# AI Language Translator

Small Django project for translating text between languages.

## About
This project contains a Django app (translator) for translating text. It uses a local SQLite database by default and includes static and template files.

## Requirements
- Python 3.8+ (tested)
- pip
- (optional) Git

## Quick start (Windows / PowerShell)

1. Open PowerShell and change into the project directory:

```powershell
cd C:\Project\AiLanguageTranslator
```

2. (Recommended) Create and activate a virtual environment:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

3. Install dependencies

- If you have a `requirements.txt` file:

```powershell
pip install -r requirements.txt
```

- If not, install Django (and any other packages you need):

```powershell
pip install django
```

4. Apply migrations and create a superuser (optional):

```powershell
python manage.py migrate
python manage.py createsuperuser
```

5. Run the development server:

```powershell
python manage.py runserver
```

Then open http://127.0.0.1:8000 in your browser.

## Run tests

```powershell
python manage.py test
```

## Git / GitHub
- A `.gitignore` is included to avoid committing `db.sqlite3`, virtual environments and compiled files.
- To push this project to a new GitHub repository, initialize (or reinitialize) git, add a remote, and push (example):

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

Replace the remote URL with your repository URL. For HTTPS pushes GitHub will require a Personal Access Token (PAT) for authentication unless you use the Git Credential Manager or SSH keys.

## Project layout (important files)
- `manage.py` — Django management script
- `language_translator/` — Django project configuration
- `translator/` — main app (views, templates, static)
- `db.sqlite3` — default local database (ignored by git)

## Notes
- If you accidentally commit files that should be ignored, run:

```powershell
git rm -r --cached .
git add .
git commit -m "Apply .gitignore"
```

- To remove the local git repository (start fresh): delete the `.git` folder and re-run `git init`.

## Contributing
Feel free to open issues or submit pull requests.

## License
Add a license file if you plan to publish this project (e.g., `MIT`, `Apache-2.0`).
