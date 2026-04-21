#!/bin/bash

# Script de démarrage du backend et frontend
# Vérifie les ports, kill les processus si nécessaire et lance les serveurs

set -e

# Couleurs pour les logs
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Ports utilisés
BACKEND_PORT=3001
FRONTEND_PORT=5173

echo -e "${BLUE}=== Démarrage de l'application Annuaire ===${NC}"
echo ""

# Fonction pour vérifier et killer un processus sur un port
check_and_kill_port() {
    local port=$1
    local service=$2
    
    echo -e "${YELLOW}Vérification du port ${port} (${service})...${NC}"
    
    # Cherche les processus sur le port
    local pid=$(lsof -ti :${port} 2>/dev/null || true)
    
    if [ -n "$pid" ]; then
        echo -e "${RED}Port ${port} occupé par le processus ${pid}${NC}"
        echo -e "${YELLOW}Arrêt du processus...${NC}"
        kill -9 $pid 2>/dev/null || true
        sleep 1
        echo -e "${GREEN}✓ Processus arrêté${NC}"
    else
        echo -e "${GREEN}✓ Port ${port} libre${NC}"
    fi
}

# Vérification des ports
check_and_kill_port $BACKEND_PORT "Backend"
check_and_kill_port $FRONTEND_PORT "Frontend"

echo ""
echo -e "${BLUE}=== Démarrage des services ===${NC}"
echo ""

# Démarrage du backend
echo -e "${YELLOW}Démarrage du backend sur le port ${BACKEND_PORT}...${NC}"
cd backend
npm run dev > ../backend.log 2>&1 &
BACKEND_PID=$!
echo -e "${GREEN}✓ Backend démarré (PID: ${BACKEND_PID})${NC}"
cd ..

# Attendre un peu que le backend démarre
sleep 2

# Démarrage du frontend
echo -e "${YELLOW}Démarrage du frontend sur le port ${FRONTEND_PORT}...${NC}"
cd frontend
npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
echo -e "${GREEN}✓ Frontend démarré (PID: ${FRONTEND_PID})${NC}"
cd ..

echo ""
echo -e "${GREEN}=== Services démarrés avec succès ===${NC}"
echo ""
echo -e "${BLUE}URLs:${NC}"
echo -e "  Backend:  ${GREEN}http://localhost:${BACKEND_PORT}${NC}"
echo -e "  Frontend: ${GREEN}http://localhost:${FRONTEND_PORT}${NC}"
echo ""
echo -e "${BLUE}PIDs:${NC}"
echo -e "  Backend:  ${BACKEND_PID}"
echo -e "  Frontend: ${FRONTEND_PID}"
echo ""
echo -e "${BLUE}Logs:${NC}"
echo -e "  Backend:  backend.log"
echo -e "  Frontend: frontend.log"
echo ""
echo -e "${YELLOW}Pour arrêter les services:${NC}"
echo -e "  kill ${BACKEND_PID} ${FRONTEND_PID}"
echo -e "  ${YELLOW}ou${NC}"
echo -e "  ./stop-dev.sh"
echo ""
echo -e "${GREEN}Appuyez sur Ctrl+C pour quitter (les services continueront en arrière-plan)${NC}"

# Sauvegarder les PIDs pour le script de stop
echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

# Attendre un signal d'interruption
trap 'echo -e "\n${YELLOW}Script interrompu. Les services continuent en arrière-plan.${NC}"; exit 0' INT

# Boucle infinie pour garder le script actif
while true; do
    sleep 1
done
