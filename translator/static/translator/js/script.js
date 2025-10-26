document.addEventListener('DOMContentLoaded', function() {
    const sourceText = document.getElementById('source-text');
    const targetText = document.getElementById('target-text');
    const sourceLang = document.getElementById('source-lang');
    const targetLang = document.getElementById('target-lang');
    const translateBtn = document.getElementById('translate-btn');
    const clearBtn = document.getElementById('clear-btn');
    const swapBtn = document.getElementById('swap-btn');
    const copyBtn = document.getElementById('copy-btn');
    const charCount = document.getElementById('char-count');
    const errorMessage = document.getElementById('error-message');
    const successMessage = document.getElementById('success-message');

    function getCookie(name) {
        let cookieValue = null;
        if (document.cookie && document.cookie !== '') {
            const cookies = document.cookie.split(';');
            for (let i = 0; i < cookies.length; i++) {
                const cookie = cookies[i].trim();
                if (cookie.substring(0, name.length + 1) === (name + '=')) {
                    cookieValue = decodeURIComponent(cookie.substring(name.length + 1));
                    break;
                }
            }
        }
        return cookieValue;
    }

    const csrftoken = getCookie('csrftoken');

    sourceText.addEventListener('input', function() {
        const count = sourceText.value.length;
        charCount.textContent = `${count} / 5000`;
    });

    clearBtn.addEventListener('click', function() {
        sourceText.value = '';
        targetText.innerHTML = '<span class="placeholder-text">Translation will appear here...</span>';
        charCount.textContent = '0 / 5000';
        hideMessages();
    });

    swapBtn.addEventListener('click', function() {
        if (sourceLang.value === 'auto') {
            showError('Cannot swap when source language is set to Auto Detect');
            return;
        }

        const tempLang = sourceLang.value;
        sourceLang.value = targetLang.value;
        targetLang.value = tempLang;

        if (targetText.textContent.trim() && !targetText.querySelector('.placeholder-text')) {
            const tempText = sourceText.value;
            sourceText.value = targetText.textContent;
            targetText.textContent = tempText;
        }
    });

    copyBtn.addEventListener('click', function() {
        const textToCopy = targetText.textContent;
        
        if (!textToCopy || targetText.querySelector('.placeholder-text')) {
            showError('No translation to copy');
            return;
        }

        navigator.clipboard.writeText(textToCopy).then(function() {
            const originalHTML = copyBtn.innerHTML;
            copyBtn.classList.add('copied');
            copyBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>Copied!';
            
            setTimeout(function() {
                copyBtn.classList.remove('copied');
                copyBtn.innerHTML = originalHTML;
            }, 2000);
        }).catch(function(err) {
            showError('Failed to copy text');
        });
    });

    translateBtn.addEventListener('click', function() {
        const text = sourceText.value.trim();

        if (!text) {
            showError('Please enter text to translate');
            return;
        }

        const source = sourceLang.value;
        const target = targetLang.value;

        if (source === target && source !== 'auto') {
            showError('Source and target languages cannot be the same');
            return;
        }

        translateText(text, source, target);
    });

    function translateText(text, sourceLang, targetLang) {
        hideMessages();
        translateBtn.disabled = true;
        translateBtn.classList.add('loading');
        targetText.innerHTML = '<span class="placeholder-text">Translating...</span>';

        fetch('/translate/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-CSRFToken': csrftoken
            },
            body: JSON.stringify({
                text: text,
                source_lang: sourceLang,
                target_lang: targetLang
            })
        })
        .then(response => response.json())
        .then(data => {
            translateBtn.disabled = false;
            translateBtn.classList.remove('loading');

            if (data.success) {
                targetText.textContent = data.translated_text;
                showSuccess('Translation completed successfully');
            } else {
                targetText.innerHTML = '<span class="placeholder-text">Translation failed. Please try again.</span>';
                showError(data.error || 'Translation failed');
            }
        })
        .catch(error => {
            translateBtn.disabled = false;
            translateBtn.classList.remove('loading');
            targetText.innerHTML = '<span class="placeholder-text">Error occurred. Please try again.</span>';
            showError('Network error. Please check your connection and try again.');
            console.error('Error:', error);
        });
    }

    function showError(message) {
        hideMessages();
        errorMessage.textContent = message;
        errorMessage.classList.add('show');
        
        setTimeout(function() {
            errorMessage.classList.remove('show');
        }, 5000);
    }

    function showSuccess(message) {
        hideMessages();
        successMessage.textContent = message;
        successMessage.classList.add('show');
        
        setTimeout(function() {
            successMessage.classList.remove('show');
        }, 3000);
    }

    function hideMessages() {
        errorMessage.classList.remove('show');
        successMessage.classList.remove('show');
    }

    sourceText.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && e.ctrlKey) {
            translateBtn.click();
        }
    });
});
