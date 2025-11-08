package main

import "sync"

// Estrutura da Task
type Task struct {
	ID          int    `json:"id"`
	Title       string `json:"title"`
	Description string `json:"description"`
	Status      string `json:"status"` // "todo", "inProgress", "done"
}

// Banco de dados em memória
var (
	taskStore = make(map[int]Task)
	idCounter = 1
	mutex     sync.Mutex
)
