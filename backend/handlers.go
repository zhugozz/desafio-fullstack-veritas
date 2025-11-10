package main

import (
	"net/http"
	"strconv"
	"strings"

	"github.com/gin-gonic/gin"
)

// Função auxiliar para validar status
func isValidStatus(status string) bool {
	switch strings.ToLower(status) {
	case "todo", "inProgress", "done":
		return true
	default:
		return false
	}
}

// GET /tasks → retorna todas as tarefas
func GetTasks(c *gin.Context) {
	mutex.Lock()
	defer mutex.Unlock()

	tasks := []Task{}
	for _, t := range taskStore {
		tasks = append(tasks, t)
	}
	c.JSON(http.StatusOK, tasks)
}

// POST /tasks → cria nova tarefa
func CreateTask(c *gin.Context) {
	var task Task
	if err := c.ShouldBindJSON(&task); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if !isValidStatus(task.Status) {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Status inválido. Use apenas: 'todo', 'inProgress' ou 'done'",
		})
		return
	}

	mutex.Lock()
	task.ID = idCounter
	idCounter++
	taskStore[task.ID] = task
	mutex.Unlock()

	c.JSON(http.StatusCreated, task)
}

// PUT /tasks/:id → atualiza tarefa
func UpdateTask(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}

	var updated Task
	if err := c.ShouldBindJSON(&updated); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	if !isValidStatus(updated.Status) {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Status inválido. Use apenas: 'todo', 'inProgress' ou 'done'",
		})
		return
	}

	mutex.Lock()
	task, exists := taskStore[id]
	if !exists {
		mutex.Unlock()
		c.JSON(http.StatusNotFound, gin.H{"error": "Tarefa não encontrada"})
		return
	}

	task.Title = updated.Title
	task.Description = updated.Description
	task.Status = updated.Status
	taskStore[id] = task
	mutex.Unlock()

	c.JSON(http.StatusOK, task)
}

// DELETE /tasks/:id → exclui tarefa
func DeleteTask(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}

	mutex.Lock()
	_, exists := taskStore[id]
	if !exists {
		mutex.Unlock()
		c.JSON(http.StatusNotFound, gin.H{"error": "Tarefa não encontrada"})
		return
	}

	delete(taskStore, id)
	mutex.Unlock()

	c.Status(http.StatusNoContent)
}
