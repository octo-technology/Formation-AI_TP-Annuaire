# Setup — Environnement de travail

Ce guide vous permet d'avoir un environnement opérationnel avant de commencer le TP.

---

## 1. Prérequis communs (macOS et Windows)

### Node.js ≥ 18

**macOS :**
```bash
node --version   # doit afficher v18.x.x ou supérieur
```
Si absent : télécharger sur [nodejs.org](https://nodejs.org) (version LTS recommandée).

**Windows :**
Télécharger l'installeur `.msi` LTS sur [nodejs.org](https://nodejs.org). Relancer le terminal après installation.

```bash
node --version   # doit afficher v18.x.x ou supérieur
npm --version    # doit afficher 9.x.x ou supérieur
```

### Git

**macOS :** git est inclus avec Xcode Command Line Tools.
```bash
git --version
```
Si absent : `xcode-select --install`

**Windows :** Télécharger [Git for Windows](https://git-scm.com/download/win). Cocher "Git Bash" à l'installation.

---

## 2. Installation de Superpowers

Superpowers est un plugin pour votre agent IA. Suivez les instructions correspondant à votre outil.

### Claude Code (CLI)

**macOS et Windows :**

1. Installer Claude Code si ce n'est pas déjà fait :
```bash
npm install -g @anthropic-ai/claude-code
```

2. Installer le plugin Superpowers depuis le marketplace officiel :
```
/plugin install superpowers@claude-plugins-official
```

3. Vérifier l'installation :
```
/plugin list
```
Vous devez voir `superpowers` dans la liste.

---

### Cursor (éditeur UI)

**macOS et Windows :**

1. Ouvrir Cursor
2. Dans le panneau Agent (chat), taper :
```
/add-plugin superpowers
```
ou rechercher "superpowers" dans la marketplace de plugins Cursor.

3. Vérifier : ouvrir un projet et taper `/` dans le chat — vous devez voir les skills Superpowers dans les suggestions.

---

### VS Code + GitHub Copilot (éditeur UI)

Superpowers n'est pas disponible nativement via une commande plugin dans VS Code. Deux options :

**Option A — Utiliser Claude Code en parallèle** (recommandé pour ce TP) :
Garder VS Code pour éditer le code, et utiliser Claude Code CLI dans un terminal séparé pour les interactions avec l'agent.

**Option B — Copilot Agent Mode** :
Dans Copilot Chat, basculer en mode "Agent". Les skills Superpowers ne se déclenchent pas automatiquement, mais vous pouvez les invoquer manuellement en précisant dans votre prompt : "utilise le workflow brainstorming → plan → implémentation TDD".

---

### OpenCode (CLI)

**macOS et Windows :**

1. Installer OpenCode si ce n'est pas déjà fait : voir [opencode.ai](https://opencode.ai).

2. Ajouter Superpowers dans votre `opencode.json` (global ou projet) :
```json
{
  "plugin": ["superpowers@git+https://github.com/obra/superpowers.git"]
}
```

3. Redémarrer OpenCode — le plugin s'installe automatiquement via Bun et enregistre tous les skills.

4. Vérifier : demander à l'agent *"Tell me about your superpowers"* — il doit lister les skills disponibles.

---

## 3. Lancer l'application de départ

```bash
cd annuaire_V1

# Terminal 1 — Backend
cd backend
npm install
npm run dev
# → Backend sur http://localhost:3001

# Terminal 2 — Frontend
cd frontend
npm install
npm run dev
# → Frontend sur http://localhost:5173
```

Ouvrir http://localhost:5173 — vous devez voir la landing page avec le bouton "Accéder à l'annuaire" activé.

---

## 4. Troubleshooting

### Port déjà utilisé

```bash
# macOS
lsof -i :3001
kill -9 <PID>

lsof -i :5173
kill -9 <PID>

# Windows (PowerShell)
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### Skills Superpowers non détectés

- Vérifier que le plugin est bien installé : `/plugin list` dans Claude Code
- Relancer Claude Code après l'installation
- Sur Windows, s'assurer que le terminal utilisé est bien celui où Claude Code est installé (pas un terminal système différent)

### Version Node insuffisante

```bash
# macOS — avec nvm
nvm install 18
nvm use 18

# Windows — avec nvm-windows
nvm install 18.0.0
nvm use 18.0.0
```

### npm install échoue sur Windows

Lancer le terminal en mode Administrateur, ou vérifier que les droits d'accès au dossier sont corrects.
