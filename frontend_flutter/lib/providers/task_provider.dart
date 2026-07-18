import 'package:flutter/foundation.dart';
import '../api/task_api.dart';
import '../models/task.dart';

class TaskProvider with ChangeNotifier {
  final TaskApi _taskApi = TaskApi();

  List<Task> _tasks = [];
  bool _isLoading = false;
  String? _error;
  
  // Filters
  String? _searchQuery;
  String? _statusFilter;
  String? _priorityFilter;
  int _currentPage = 1;
  bool _hasMore = true;

  List<Task> get tasks => _tasks;
  bool get isLoading => _isLoading;
  String? get error => _error;
  bool get hasMore => _hasMore;

  Future<void> fetchTasks({bool refresh = false}) async {
    if (refresh) {
      _currentPage = 1;
      _hasMore = true;
      _tasks.clear();
    }

    if (!_hasMore) return;

    _isLoading = true;
    _error = null;
    notifyListeners();

    try {
      final fetchedTasks = await _taskApi.getTasks(
        page: _currentPage,
        limit: 15,
        search: _searchQuery,
        status: _statusFilter,
        priority: _priorityFilter,
      );

      if (fetchedTasks.isEmpty || fetchedTasks.length < 15) {
        _hasMore = false;
      }

      _tasks.addAll(fetchedTasks);
      _currentPage++;
      _isLoading = false;
      notifyListeners();
    } catch (e) {
      _error = e.toString();
      _isLoading = false;
      notifyListeners();
    }
  }

  void setFilters({String? search, String? status, String? priority}) {
    _searchQuery = search;
    _statusFilter = status;
    _priorityFilter = priority;
    fetchTasks(refresh: true);
  }

  Future<bool> addTask(Map<String, dynamic> taskData) async {
    try {
      final newTask = await _taskApi.createTask(taskData);
      _tasks.insert(0, newTask);
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> updateTask(int id, Map<String, dynamic> taskData) async {
    try {
      final updatedTask = await _taskApi.updateTask(id, taskData);
      final index = _tasks.indexWhere((t) => t.id == id);
      if (index != -1) {
        _tasks[index] = updatedTask;
        notifyListeners();
      }
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> updateTaskStatus(int id, String status) async {
    try {
      final updatedTask = await _taskApi.updateTaskStatus(id, status);
      final index = _tasks.indexWhere((t) => t.id == id);
      if (index != -1) {
        _tasks[index] = updatedTask;
        notifyListeners();
      }
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }

  Future<bool> deleteTask(int id) async {
    try {
      await _taskApi.deleteTask(id);
      _tasks.removeWhere((t) => t.id == id);
      notifyListeners();
      return true;
    } catch (e) {
      _error = e.toString();
      notifyListeners();
      return false;
    }
  }
}
