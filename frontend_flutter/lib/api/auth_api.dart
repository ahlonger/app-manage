import '../models/user.dart';
import 'api_client.dart';

class AuthApi {
  final ApiClient _apiClient = ApiClient();

  Future<Map<String, dynamic>> login(String email, String password) async {
    final response = await _apiClient.dio.post('/auth/login', data: {
      'email': email,
      'password': password,
    });
    return response.data;
  }

  Future<Map<String, dynamic>> register(String name, String email, String password) async {
    final response = await _apiClient.dio.post('/auth/register', data: {
      'name': name,
      'email': email,
      'password': password,
    });
    return response.data;
  }

  Future<User> getProfile() async {
    final response = await _apiClient.dio.get('/user/profile');
    return User.fromJson(response.data['data']);
  }
}
