package handlers

import (
	"log"
	"net/http"
	"strconv"

	"github.com/gin-gonic/gin"
	"kanban/internal/models"
	"kanban/internal/storage"
)

// GET /tasks → retorna todas as tarefas
func GetTasks(c *gin.Context) {
	tasks := storage.GetTasks()
	c.JSON(http.StatusOK, tasks)
}

// POST /tasks → cria nova tarefa
func CreateTask(c *gin.Context) {
	var task models.Task
	if err := c.ShouldBindJSON(&task); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	// Validação de status
	if task.Status != "todo" && task.Status != "inprogress" && task.Status != "done" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Status inválido. Use 'todo', 'inprogress' ou 'done'."})
		return
	}

	created := storage.CreateTask(task)
	c.JSON(http.StatusCreated, created)
}

// PUT /tasks/:id → atualiza tarefa
func UpdateTask(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}

	var updated models.Task
	if err := c.ShouldBindJSON(&updated); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	log.Printf(" Recebendo tarefa com status: %s", updated.Status)

	// Validação de status
	if updated.Status != "todo" && updated.Status != "inprogress" && updated.Status != "done" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Status inválido. Use 'todo', 'inprogress' ou 'done'."})
		return
	}

	task, ok := storage.UpdateTask(id, updated)
	if !ok {
		c.JSON(http.StatusNotFound, gin.H{"error": "Tarefa não encontrada"})
		return
	}

	c.JSON(http.StatusOK, task)
}

// DELETE /tasks/:id → exclui tarefa
func DeleteTask(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "ID inválido"})
		return
	}

	if ok := storage.DeleteTask(id); !ok {
		c.JSON(http.StatusNotFound, gin.H{"error": "Tarefa não encontrada"})
		return
	}

	c.Status(http.StatusNoContent)
}
