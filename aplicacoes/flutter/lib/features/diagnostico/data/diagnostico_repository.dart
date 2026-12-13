import '../../../core/services/api_service.dart';
class DiagnosticoRepository { final ApiService api; DiagnosticoRepository(this.api); Future<bool> consultar()=>api.health(); }
