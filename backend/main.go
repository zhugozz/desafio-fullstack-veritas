package main

import (
	"encoding/json"
	"log"
	"os"


	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)




	var (
	filePath = "tasks.json"
)

// loadTasksFromFile lê o arquivo JSON e popula taskStore e idCounter
func loadTasksFromFile() {
	data, err := os.ReadFile(filePath)
	if err != nil {
		log.Println(" Nenhum arquivo JSON encontrado. Iniciando com store vazio.")
		return
	}

	var tasks []Task
	if err := json.Unmarshal(data, &tasks); err != nil {
		log.Println(" Erro ao fazer unmarshal do arquivo JSON:", err)
		return
	}

	mutex.Lock()
	defer mutex.Unlock()
	for _, t := range tasks {
		taskStore[t.ID] = t
		if t.ID >= idCounter {
			idCounter = t.ID + 1
		}
	}
	log.Println(" Tarefas carregadas do arquivo:", filePath)
}

// saveTasksToFile grava o conteúdo atual de taskStore em tasks.json
func saveTasksToFile() {
	mutex.Lock()
	defer mutex.Unlock()

	tasks := make([]Task, 0, len(taskStore))
	for _, t := range taskStore {
		tasks = append(tasks, t)
	}

	data, err := json.MarshalIndent(tasks, "", "  ")
	if err != nil {
		log.Println(" Erro ao converter tarefas para JSON:", err)
		return
	}

	if err := os.WriteFile(filePath, data, 0644); err != nil {
		log.Println(" Erro ao escrever arquivo JSON:", err)
		return
	}
	log.Println(" tasks salvas em", filePath)
}

// middlewareSaveOnMutations salva o arquivo após handlers que mutam dados
func middlewareSaveOnMutations() gin.HandlerFunc {
	return func(c *gin.Context) {
		// Processa o handler
		c.Next()

		// Após o handler, se a rota for /tasks e o método mutar dados, salva
		method := c.Request.Method
		path := c.FullPath() 
		if path == "" {
			// fallback para request path (menos preciso)
			path = c.Request.URL.Path
		}

		if (method == "POST" || method == "PUT" || method == "DELETE") && (path == "/tasks" || ginPathMatchesTasks(path)) {
			// salva num goroutine curta para não bloquear demais - ainda há lock no save
			saveTasksToFile()
		}
	}
}

// ginPathMatchesTasks tenta identificar rotas do tipo /tasks/:id também
func ginPathMatchesTasks(p string) bool {
	// simples check para incluir "/tasks" e "/tasks/{id}"
	if p == "/tasks" {
		return true
	}
	// se começa com /tasks/
	if len(p) >= 7 && p[:7] == "/tasks/" {
		return true
	}
	return false
}



func main() {
	// Carrega variáveis do .env
	if err := godotenv.Load(); err != nil {
		log.Println("⚠️  Nenhum arquivo .env encontrado, usando valores padrão")
	}

	frontendURL := os.Getenv("FRONTEND_URL")
	if frontendURL == "" {
		frontendURL = "http://localhost:3000"
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	// Carrega dados do arquivo JSON 
	loadTasksFromFile()

	r := gin.Default()

	// Aplica middleware que salva automaticamente após POST/PUT/DELETE em /tasks
	r.Use(middlewareSaveOnMutations())

	// Configuração do CORS dinâmica
	r.Use(cors.New(cors.Config{
		AllowOrigins:     []string{frontendURL},
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE"},
		AllowHeaders:     []string{"Content-Type"},
		AllowCredentials: true,
	}))

	// Rotas da API — os handlers (GetTasks, CreateTask, UpdateTask, DeleteTask)
	
	r.GET("/tasks", GetTasks)
	r.POST("/tasks", CreateTask)
	r.PUT("/tasks/:id", UpdateTask)
	r.DELETE("/tasks/:id", DeleteTask)

	log.Printf(" Servidor rodando na porta:%s (permitindo origem %s)\n", port, frontendURL)
	if err := r.Run(":" + port); err != nil {
		log.Fatal(err)
	}
}
