import 'dart:convert';
import 'package:http/http.dart' as http;
class ApiService {
  Future<bool> health() async {
    const url=String.fromEnvironment('API_URL');
    if(url.isEmpty) throw StateError('API não configurada');
    final response=await http.get(Uri.parse('$url/health')).timeout(const Duration(seconds:5));
    if(response.statusCode!=200) throw StateError('API indisponível');
    final data=jsonDecode(response.body);
    return data is Map<String,dynamic> && data['status']=='ok' && data['service']=='mock-central' && data['mode']=='technical-proof';
  }
}
