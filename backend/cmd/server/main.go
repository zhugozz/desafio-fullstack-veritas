package main

import (
	"log"

	"github.com/gin-gonic/gin"
	"kanban/internal/config"
	"kanban/internal/routes"
)

func main() {
	cfg := config.Load()

	r := gin.Default()
	routes.Register(r, cfg)

	log.Printf("🚀 Servidor rodando na porta %s", cfg.Port)
	r.Run(":" + cfg.Port)
}
