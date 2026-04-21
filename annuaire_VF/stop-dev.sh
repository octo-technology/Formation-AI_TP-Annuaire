#!/bin/bash

# Script d'arrêt du backend et frontend

set -e

# Couleurs pour les logs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}=== Arrêt de l'application Annuaire ===${NC}"
echo ""

# Fonction pour arrêter un service
stop_service() {
    local pid_file=$1
    local service=$2
    
    if [ -f "$pid_file" ]; then
        local pid=$(cat $pid_file)
        echo -e "${YELLOW}Arrêt de ${service} (PID: ${pid})...${NC}"
        
        if kill -0 $pid 2>/dev/null; then
            kill $pid 2>/dev/null || true
            sleep 1
            
            # Vérifier si le processus est toujours en cours
            if kill -0 $pid 2>/dev/null; then
                echo -e "${RED}Le processus est toujours actif, arrêt forcé...${NC}"
                kill -9 $pid 2>/dev/null || true
            fi
            
            echo -e "${GREEN}✓ ${service} arrêté${NC}"
        else
            echo -e "${YELLOW}Le processus ${service} n'est plus actif${NC}"
        fi
        
        rm $pid_file
    else
        echo -e "${YELLOW}Aucun fichier PID trouvé pour ${service}${NC}"
    fi
}

# Arrêt des services
stop_service ".backend.pid" "Backend"
stop_service ".frontend.pid" "Frontend"

# Nettoyage supplémentaire des ports
echo ""
echo -e "${YELLOW}Nettoyage des ports...${NC}"

# Backend (3001)
if lsof -ti :3001 > /dev/null 2>&1; then
    lsof -ti :3001 | xargs kill -9 2>/dev/null || true
    echo -e "${GREEN}✓ Port 3001 nettoyé${NC}"
fi

# Frontend (5173)
if lsof -ti :5173 > /dev/null 2>&1; then
    lsof -ti :5173 | xargs kill -9 2>/dev/null || true
    echo -e "${GREEN}✓ Port 5173 nettoyé${NC}"
fi

echo ""
echo -e "${GREEN}=== Services arrêtés avec succès ===${NC}"
