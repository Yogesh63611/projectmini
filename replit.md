# AI Language Translator

## Overview
A Django-based web application for translating text between different languages using AI. The application features a modern, responsive frontend with a clean gradient-based theme.

## Project Architecture

### Backend (Django)
- **Framework**: Django 5.2.7
- **Structure**: 
  - `language_translator/`: Main project configuration
  - `translator/`: Translation app with views and URL routing
  - Database: SQLite3 (development)

### Frontend
- **HTML5**: Semantic markup with modern structure
- **CSS3**: Custom styling with gradient themes, animations, and responsive design
- **JavaScript**: Vanilla JS for translation API calls and UI interactions
- **Design Features**:
  - Dual text containers (source and target)
  - Language selection dropdowns (16 languages supported)
  - Character counter (5000 char limit)
  - Swap languages button
  - Copy to clipboard functionality
  - Loading states and error handling

## Features Implemented
- ✅ Modern responsive UI with gradient themes
- ✅ Source and target text containers
- ✅ Language selection (Auto-detect + 15 languages)
- ✅ Character counting
- ✅ Language swap functionality
- ✅ Copy to clipboard
- ✅ Loading states and animations
- ✅ Error and success message display
- ✅ Django backend structure for API integration

## How to Add Translation API
The translation endpoint is ready at `/translate/` in `translator/views.py`. 

To integrate your translation API:
1. Open `translator/views.py`
2. Find the `translate_text` function
3. Replace the placeholder line:
   ```python
   translated_text = f"[Translation from {source_lang} to {target_lang}]: {text}"
   ```
   with your actual API call logic

## Recent Changes
- **2025-10-26**: Initial project setup with Django, modern frontend, and API-ready backend structure

## User Preferences
- Preferred stack: Django with vanilla HTML/CSS/JavaScript (no frameworks)
- Design preference: Modern, clean theme with gradients
