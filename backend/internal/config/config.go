package config

import (
	"log"
	"os"

	"github.com/joho/godotenv"
)

type Config struct {
	FrontendURL string
	Port        string
}

func Load() *Config {
	_ = godotenv.Load()

	frontendURL := os.Getenv("FRONTEND_URL")
	if frontendURL == "" {
		frontendURL = "http://localhost:3000"
	}

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Println("✅ Configurações carregadas")
	return &Config{FrontendURL: frontendURL, Port: port}
}
