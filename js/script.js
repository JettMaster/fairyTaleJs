document.addEventListener('DOMContentLoaded', function() {
    const originalText = [
        "Жили-были {var1} да {var2}",
        "Была у них {var3}",
        "Снесла {var3} {var4}, не простое - золотое",
        "- {var1} бил, бил - не разбил",
        "- {var2} била, била - не разбила",
        "{var5} бежала, {var6} задела, {var4} упало и разбилось.",
        "{var1} плачет, {var2} плачет, а {var3} кудахчет:",
        "{speech}"
    ];

    const createTextBtn = document.getElementById('createText');
    const replaceVarsBtn = document.getElementById('replaceVars'); // Исправлено на replaceVars
    const resultDiv = document.getElementById('result');

    createTextBtn.addEventListener('click', function() {
        resultDiv.innerHTML = originalText.join('<br>');
    });

    replaceVarsBtn.addEventListener('click', function() {
        const values = {};

        // Получаем значения из всех input'ов
        for (let i = 1; i <= 6; i++) {
            const inputValue = document.getElementById(`var${i}`).value.trim();
            values[`var${i}`] = inputValue || `{var${i}}`;
        }

        const speechValue = document.getElementById('speech').value.trim();
        values['speech'] = speechValue || '{speech}';

        // Заменяем переменные в тексте
        const replacedText = originalText.map(line => {
            return line.replace(/{(\w+)}/g, (match, variable) => {
                return values[variable] || match;
            });
        });

        resultDiv.innerHTML = replacedText.join('<br>');
    });

    // Инициализируем начальный текст
    resultDiv.innerHTML = 'Нажмите "Создать текст" чтобы увидеть оригинальную сказку';
});