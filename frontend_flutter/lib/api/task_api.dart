import '../models/task.dart';
import 'api_client.dart';

class TaskApi {
  final ApiClient _apiClient = ApiClient();

  Future<List<Task>> getTasks({
    int page = 1,
    int limit = 10,
    String? search,
    String? status,
    String? priority,
  }) async {
    final queryParameters = {
      'page': page,
      'limit': limit,
      if (search != null && search.isNotEmpty) 'search': search,
      if (status != null && status.isNotEmpty) 'status': status,
      if (priority != null && priority.isNotEmpty) 'priority': priority,
    };

    final response = await _apiClient.dio.get('/tasks', queryParameters: queryParameters);
    final List<dynamic> data = response.data['data'];
    return data.map((json) => Task.fromJson(json)).toList();
  }

  Future<Task> getTaskById(int id) async {
    final response = await _apiClient.dio.get('/tasks/$id');
    return Task.fromJson(response.data['data']);
  }

  Future<Task> createTask(Map<String, dynamic> taskData) async {
    final response = await _apiClient.dio.post('/tasks', data: taskData);
    return Task.fromJson(response.data['data']);
  }

  Future<Task> updateTask(int id, Map<String, dynamic> taskData) async {
    final response = await _apiClient.dio.put('/tasks/$id', data: taskData);
    return Task.fromJson(response.data['data']);
  }

  Future<Task> updateTaskStatus(int id, String status) async {
    final response = await _apiClient.dio.patch('/tasks/$id/status', data: {'status': status});
    return Task.fromJson(response.data['data']);
  }

  Future<void> deleteTask(int id) async {
    await _apiClient.dio.delete('/tasks/$id');
  }
}
