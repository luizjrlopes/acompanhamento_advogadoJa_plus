"""Conferência somente leitura dos backups do painel e da API do Mock."""
import argparse
import csv
import json
from pathlib import Path


def ler_remoto(arquivo):
    path = Path(arquivo)
    if path.suffix.lower() == '.csv':
        with path.open(encoding='utf-8-sig', newline='') as handle:
            rows = list(csv.DictReader(handle))
        if len(rows) != 1 or 'dados' not in rows[0]:
            raise ValueError('O CSV remoto deve conter uma linha com a coluna dados.')
        return json.loads(rows[0]['dados'])
    with path.open(encoding='utf-8-sig') as handle:
        value = json.load(handle)
    return value['dados'] if isinstance(value, dict) and 'dados' in value else value


def conferir(local, remoto):
    def indice(data, nome):
        users = data.get('users')
        if not isinstance(users, list):
            raise ValueError(f'Lista de usuários ausente na base {nome}.')
        result = {}
        ids = set()
        for user in users:
            email = str(user.get('email', '')).strip().lower()
            uid = user.get('id')
            if not email.endswith('@example.test') or not uid or email in result or uid in ids:
                raise ValueError(f'Identidade inválida ou duplicada na base {nome}.')
            result[email] = user
            ids.add(uid)
        return result

    left, right = indice(local, 'local'), indice(remoto, 'remota')
    local_ids = {u['id'] for u in left.values()}
    for office in local.get('offices', []):
        if office.get('owner') not in local_ids or not set(office.get('members', [])) <= local_ids:
            raise ValueError('Escritório local com referência de usuário inválida.')
    for operation in local.get('ops', []):
        if operation.get('user') not in local_ids:
            raise ValueError('Operação local com referência de usuário inválida.')
    vinculos = [{'id_local': left[email]['id'], 'id_api': right[email]['id']} for email in sorted(left.keys() & right.keys())]
    return {
        'contas_locais': len(left), 'contas_remotas': len(right),
        'vinculos': vinculos,
        'ids_locais_sem_conta_remota': [left[email]['id'] for email in sorted(left.keys() - right.keys())],
        'ids_remotos_sem_conta_local': [right[email]['id'] for email in sorted(right.keys() - left.keys())],
        'escritorios_locais': len(local.get('offices', [])),
        'operacoes_locais': len(local.get('ops', [])),
        'observacao': 'Somente conferência: nenhum dado é alterado ou importado.',
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('local', help='Backup JSON exportado pelo painel local')
    parser.add_argument('remoto', help='Backup CSV do Supabase ou JSON da API')
    args = parser.parse_args()
    with Path(args.local).open(encoding='utf-8-sig') as handle:
        local = json.load(handle)
    print(json.dumps(conferir(local, ler_remoto(args.remoto)), ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
