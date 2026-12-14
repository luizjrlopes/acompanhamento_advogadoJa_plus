import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location('conferir_migracao', Path(__file__).parents[1] / 'scripts' / 'conferir_migracao.py')
module = importlib.util.module_from_spec(spec)
spec.loader.exec_module(module)

class Conferencia(unittest.TestCase):
    def test_vincula_sem_alterar_ids(self):
        local = {'users': [{'id':'U1','email':'maria@example.test'}, {'id':'U2','email':'nova@example.test'}], 'ops': [], 'offices': []}
        remote = {'users': [{'id':'remote-1','email':'MARIA@example.test'}]}
        result = module.conferir(local, remote)
        self.assertEqual(result['vinculos'], [{'id_local':'U1','id_api':'remote-1'}])
        self.assertEqual(result['ids_locais_sem_conta_remota'], ['U2'])
        self.assertEqual(local['users'][0]['id'], 'U1')
        self.assertEqual(remote['users'][0]['id'], 'remote-1')

    def test_recusa_duplicacao_e_referencias_invalidas(self):
        duplicate = {'users':[{'id':'U1','email':'a@example.test'},{'id':'U2','email':'A@example.test'}]}
        with self.assertRaises(ValueError): module.conferir(duplicate, {'users':[]})
        broken = {'users':[{'id':'U1','email':'a@example.test'}], 'offices':[{'owner':'U9','members':[]}]}
        with self.assertRaises(ValueError): module.conferir(broken, {'users':[]})

if __name__ == '__main__': unittest.main()
