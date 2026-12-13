import 'package:flutter/material.dart';
import '../../../core/services/api_service.dart';
import '../data/diagnostico_repository.dart';
import '../view_models/diagnostico_view_model.dart';
class DiagnosticoScreen extends StatefulWidget {const DiagnosticoScreen({super.key}); @override State<DiagnosticoScreen> createState()=>_DiagnosticoScreenState();}
class _DiagnosticoScreenState extends State<DiagnosticoScreen>{
 final vm=DiagnosticoViewModel(DiagnosticoRepository(ApiService()));
 @override void dispose(){vm.dispose();super.dispose();}
 @override Widget build(BuildContext context)=>Scaffold(appBar:AppBar(title:const Text('Prova técnica Flutter')),body:Padding(padding:const EdgeInsets.all(24),child:ListenableBuilder(listenable:vm,builder:(context,child)=>Column(crossAxisAlignment:CrossAxisAlignment.start,children:[const Text('Não é uma tela comercial.'),ElevatedButton(onPressed:vm.busy?null:vm.consultar,child:const Text('Verificar conexão')),Text(vm.busy?'Consultando…':vm.status)]))));
}
