import 'package:dio/dio.dart';
import '../services/local_storage_service.dart';

class ApiClient {
  static const String baseUrl = 'http://localhost:3000/api'; // Update for Android Emulator if needed (10.0.2.2:3000)
  
  final Dio _dio;
  final LocalStorageService _storageService = LocalStorageService();

  ApiClient() : _dio = Dio(BaseOptions(
    baseUrl: baseUrl,
    connectTimeout: const Duration(seconds: 10),
    receiveTimeout: const Duration(seconds: 10),
    headers: {
      'Content-Type': 'application/json',
    },
  )) {
    _setupInterceptors();
  }

  Dio get dio => _dio;

  void _setupInterceptors() {
    _dio.interceptors.add(
      InterceptorsWrapper(
        onRequest: (options, handler) async {
          final accessToken = await _storageService.getAccessToken();
          if (accessToken != null) {
            options.headers['Authorization'] = 'Bearer $accessToken';
          }
          return handler.next(options);
        },
        onError: (DioException e, handler) async {
          if (e.response?.statusCode == 401 && !e.requestOptions.path.contains('auth')) {
            // Handle token refresh logic here
            // Simplified for now, in a production app you'd queue requests, refresh token, then retry
            await _storageService.clearTokens();
            // Typically you would trigger a logout event here
          }
          return handler.next(e);
        },
      ),
    );
  }
}
