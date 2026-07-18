import 'package:flutter/foundation.dart';
import '../api/auth_api.dart';
import '../models/user.dart';
import '../services/local_storage_service.dart';

class AuthProvider with ChangeNotifier {
  final AuthApi _authApi = AuthApi();
  final LocalStorageService _storageService = LocalStorageService();

  User? _user;
  bool _isLoading = false;
  String? _error;
  bool _isAuthenticated = false;

  User? get user => _user;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get isAuthenticated => _isAuthenticated;

  Future<void> checkAuthStatus() async {
    _isLoading = true;
    notifyListeners();

    final token = await _storageService.getAccessToken();
    if (token != null) {
      try {
        _user = await _authApi.getProfile();
        _isAuthenticated = true;
      } catch (e) {
        _isAuthenticated = false;
        await _storageService.clearTokens();
      }
    } else {
      _isAuthenticated = false;
    }

    _isLoading = false;
    notifyListeners();
  }

  Future<bool> login(String email, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await _authApi.login(email, password);
      final data = response['data'];
      
      await _storageService.saveTokens(data['accessToken'], data['refreshToken']);
      _user = User.fromJson(data['user']);
      _isAuthenticated = true;
      
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<bool> register(String name, String email, String password) async {
    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final response = await _authApi.register(name, email, password);
      final data = response['data'];
      
      await _storageService.saveTokens(data['accessToken'], data['refreshToken']);
      _user = User.fromJson(data['user']);
      _isAuthenticated = true;
      
      _isLoading = false;
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
      return false;
    }
  }

  Future<void> logout() async {
    await _storageService.clearTokens();
    _user = null;
    _isAuthenticated = false;
    notifyListeners();
  }
}
