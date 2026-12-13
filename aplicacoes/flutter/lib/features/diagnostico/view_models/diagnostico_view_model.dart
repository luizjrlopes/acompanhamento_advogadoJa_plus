import 'package:flutter/foundation.dart';
import '../data/diagnostico_repository.dart';
class DiagnosticoViewModel extends ChangeNotifier {
 final DiagnosticoRepository repository; DiagnosticoViewModel(this.repository);
 String status='Não consultado'; bool busy=false; bool _disposed=false;
 Future<void> consultar() async { if(busy||_disposed)return;busy=true;notifyListeners();try{status=await repository.consultar()?'Mock acessível':'Resposta incompatível';}catch(_){status='API indisponível';}finally{busy=false;if(!_disposed)notifyListeners();}}
 @override void dispose(){_disposed=true;super.dispose();}
}
