// script.js
class StatsManager {
    constructor() {
        this.stats = {
            charm: 85,
            creativity: 92,
            determination: 78,
            elegance: 88,
            fashion: 95,
            art: 87,
            intuition: 90
        };
        
        this.originalStats = {...this.stats};
        this.modifiedStats = 0;
        
        this.initializeEventListeners();
        this.updateTotalScore();
    }
    
    initializeEventListeners() {
        // Botones de incremento/decremento principales
        document.querySelectorAll('.control-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const stat = e.currentTarget.dataset.stat;
                const isPlus = e.currentTarget.classList.contains('plus-btn');
                this.adjustStat(stat, isPlus ? 1 : -1);
            });
        });
        
        // Botones de incremento/decremento secundarios
        document.querySelectorAll('.sec-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const stat = e.currentTarget.dataset.stat;
                const isPlus = e.currentTarget.classList.contains('plus-btn');
                this.adjustStat(stat, isPlus ? 1 : -1);
            });
        });
        
        // Botón de reinicio
        document.getElementById('resetBtn').addEventListener('click', () => {
            this.resetStats();
        });
        
        // Botón de guardar
        document.getElementById('saveBtn').addEventListener('click', () => {
            this.saveStats();
        });
        
        // Efectos de hover para botones
        this.initializeButtonEffects();
    }
    
    adjustStat(stat, change) {
        const newValue = this.stats[stat] + change;
        
        // Validar límites (0-100)
        if (newValue >= 0 && newValue <= 100) {
            this.stats[stat] = newValue;
            this.updateStatDisplay(stat);
            this.updateModifiedStats();
            this.animateStatChange(stat, change);
        }
        
        // Efecto de sonido (opcional)
        this.playClickSound();
    }
    
    updateStatDisplay(stat) {
        const valueElement = document.getElementById(`${stat}-value`);
        const barElement = document.getElementById(`${stat}-bar`);
        
        if (valueElement) {
            valueElement.textContent = this.stats[stat];
            valueElement.style.color = this.getStatColor(this.stats[stat]);
        }
        
        if (barElement) {
            barElement.style.width = `${this.stats[stat]}%`;
            barElement.style.background = this.getProgressColor(this.stats[stat]);
        }
    }
    
    getStatColor(value) {
        if (value >= 80) return '#ff6b9d'; // Rosa vibrante
        if (value >= 60) return '#c4a1ff'; // Lavanda
        if (value >= 40) return '#7fffd4'; // Ment
        return '#ffb28b'; // Melocotón
    }
    
    getProgressColor(value) {
        if (value >= 80) return 'linear-gradient(135deg, #ff6b9d, #c4a1ff)';
        if (value >= 60) return 'linear-gradient(135deg, #c4a1ff, #7fffd4)';
        if (value >= 40) return 'linear-gradient(135deg, #7fffd4, #ffb28b)';
        return 'linear-gradient(135deg, #ffb28b, #ff9ec0)';
    }
    
    animateStatChange(stat, change) {
        const valueElement = document.getElementById(`${stat}-value`);
        if (valueElement) {
            valueElement.style.transform = 'scale(1.2)';
            valueElement.style.color = change > 0 ? '#7fffd4' : '#ffb28b';
            
            setTimeout(() => {
                valueElement.style.transform = 'scale(1)';
                valueElement.style.color = this.getStatColor(this.stats[stat]);
            }, 300);
        }
    }
    
    updateModifiedStats() {
        let modified = 0;
        Object.keys(this.stats).forEach(stat => {
            if (this.stats[stat] !== this.originalStats[stat]) {
                modified++;
            }
        });
        
        this.modifiedStats = modified;
        document.getElementById('modified-stats').textContent = modified;
        
        // Cambiar color según cantidad de modificaciones
        const element = document.getElementById('modified-stats');
        if (modified === 0) {
            element.style.color = '#8a7a9a';
        } else if (modified <= 3) {
            element.style.color = '#7fffd4';
        } else {
            element.style.color = '#ff6b9d';
        }
    }
    
    updateTotalScore() {
        const total = Object.values(this.stats).reduce((sum, value) => sum + value, 0);
        document.getElementById('total-score').textContent = total;
        
        // Efecto visual para el total
        const element = document.getElementById('total-score');
        element.style.color = this.getTotalColor(total);
    }
    
    getTotalColor(total) {
        if (total >= 600) return '#ff6b9d';
        if (total >= 550) return '#c4a1ff';
        if (total >= 500) return '#7fffd4';
        return '#ffb28b';
    }
    
    resetStats() {
        // Animación de confirmación
        const resetBtn = document.getElementById('resetBtn');
        resetBtn.innerHTML = '<i class="fas fa-check"></i> Reiniciando...';
        resetBtn.style.background = '#7fffd4';
        
        // Restaurar estadísticas con animación
        Object.keys(this.stats).forEach((stat, index) => {
            setTimeout(() => {
                this.stats[stat] = this.originalStats[stat];
                this.updateStatDisplay(stat);
            }, index * 100);
        });
        
        setTimeout(() => {
            this.updateTotalScore();
            this.updateModifiedStats();
            
            // Restaurar botón
            resetBtn.innerHTML = '<i class="fas fa-redo"></i> Reiniciar Estadísticas';
            resetBtn.style.background = '';
            
            // Mostrar mensaje de éxito
            this.showMessage('¡Estadísticas reiniciadas!', 'success');
        }, Object.keys(this.stats).length * 100);
    }
    
    saveStats() {
        const saveBtn = document.getElementById('saveBtn');
        saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Guardando...';
        
        // Simular guardado
        setTimeout(() => {
            this.originalStats = {...this.stats};
            this.updateModifiedStats();
            
            saveBtn.innerHTML = '<i class="fas fa-check"></i> ¡Guardado!';
            saveBtn.style.background = '#7fffd4';
            
            this.showMessage('¡Cambios guardados exitosamente!', 'success');
            
            // Restaurar botón después de 2 segundos
            setTimeout(() => {
                saveBtn.innerHTML = '<i class="fas fa-save"></i> Guardar Cambios';
                saveBtn.style.background = '';
            }, 2000);
        }, 1000);
    }
    
    showMessage(text, type) {
        const message = document.createElement('div');
        message.className = `stats-message stats-message-${type}`;
        message.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check' : 'exclamation'}"></i>
            ${text}
        `;
        
        message.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: ${type === 'success' ? '#7fffd4' : '#ffb28b'};
            color: var(--text-dark);
            padding: 15px 25px;
            border-radius: 15px;
            box-shadow: 0 8px 25px rgba(0,0,0,0.15);
            z-index: 1000;
            font-weight: 600;
            animation: slideInRight 0.5s ease-out;
            display: flex;
            align-items: center;
            gap: 10px;
        `;
        
        document.body.appendChild(message);
        
        setTimeout(() => {
            message.style.animation = 'slideOutRight 0.5s ease-in forwards';
            setTimeout(() => {
                document.body.removeChild(message);
            }, 500);
        }, 3000);
    }
    
    playClickSound() {
        // Crear sonido de click (opcional)
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.1);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.1);
    }
    
    initializeButtonEffects() {
        document.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('mousedown', function() {
                this.style.transform = 'scale(0.95)';
            });
            
            btn.addEventListener('mouseup', function() {
                this.style.transform = '';
            });
            
            btn.addEventListener('mouseleave', function() {
                this.style.transform = '';
            });
        });
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const statsManager = new StatsManager();
    
    // Agregar estilos para animaciones de mensajes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    console.log('Sistema de estadísticas shoujo inicializado ✨');
});