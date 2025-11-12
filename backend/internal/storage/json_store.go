package storage

import (
	"encoding/json"
	"os"
	"sync"

	"kanban/internal/models"
)

var (
	taskStore = make(map[int]models.Task)
	idCounter = 1
	mutex     sync.Mutex
)

func LoadTasks() {
	data, err := os.ReadFile("tasks.json")
	if err != nil {
		return // Se o arquivo não existir ainda, ignora
	}
	_ = json.Unmarshal(data, &taskStore)

	// Atualiza o idCounter para não sobrescrever IDs
	maxID := 0
	for id := range taskStore {
		if id > maxID {
			maxID = id
		}
	}
	idCounter = maxID + 1
}

func SaveTasks() {
	data, _ := json.MarshalIndent(taskStore, "", "  ")
	_ = os.WriteFile("tasks.json", data, 0644)
}

func CreateTask(task models.Task) models.Task {
	mutex.Lock()
	defer mutex.Unlock()

	task.ID = idCounter
	idCounter++
	taskStore[task.ID] = task

	SaveTasks()
	return task
}

func UpdateTask(id int, updated models.Task) (models.Task, bool) {
	mutex.Lock()
	defer mutex.Unlock()

	task, exists := taskStore[id]
	if !exists {
		return models.Task{}, false
	}

	task.Title = updated.Title
	task.Description = updated.Description
	task.Status = updated.Status

	taskStore[id] = task
	SaveTasks()
	return task, true
}

func DeleteTask(id int) bool {
	mutex.Lock()
	defer mutex.Unlock()

	_, exists := taskStore[id]
	if !exists {
		return false
	}

	delete(taskStore, id)
	SaveTasks()
	return true
}

func GetTasks() []models.Task {
	mutex.Lock()
	defer mutex.Unlock()

	tasks := []models.Task{}
	for _, t := range taskStore {
		tasks = append(tasks, t)
	}
	return tasks
}
