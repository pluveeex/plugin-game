// GAME & FUN PLUGIN - ИСПРАВЛЕННАЯ ВЕРСИЯ

export const version = "1.0";

let games = {};

export const commands = {
    // ========== РУЛЕТКА ==========
    "roulette": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        let userId = event.message.senderId;
        let username = "Пользователь";
        
        // Получаем username
        try {
            const sender = await event.message.getSender();
            if (sender && sender.username) username = sender.username;
            if (sender && sender.firstName) username = sender.firstName;
        } catch(e) {}
        
        const result = Math.random() < 0.5 ? "🔫" : "💀";
        
        if (result === "💀") {
            await client.sendMessage(chatId, { 
                message: `🔫 *РУЛЕТКА*\n\n💀 Ты проиграл! ${username} выбывает на 10 минут!\n\n🎭 Можешь попробовать снова через 10 минут`,
                parseMode: "markdown"
            });
            
            if (!db.gameBans) db.gameBans = {};
            db.gameBans[userId] = Date.now() + 10 * 60 * 1000;
            
            const fs = await import("fs");
            fs.writeFileSync("database.json", JSON.stringify(db, null, 2));
        } else {
            const prizes = ["🎁 Бонус 1000 очков", "🍺 Бесплатное пиво", "🎫 Билет в кино", "💎 Алмаз", "🐱 Котика в подарок"];
            const prize = prizes[Math.floor(Math.random() * prizes.length)];
            await client.sendMessage(chatId, { 
                message: `🎲 *РУЛЕТКА*\n\n🔫 Тебе повезло! Клацнуло мимо!\n🏆 Твой приз: ${prize}!`,
                parseMode: "markdown"
            });
        }
    },
    
    // ========== ОРЁЛ/РЕШКА ==========
    "coin": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        const side = Math.random() < 0.5 ? "🦅 ОРЁЛ" : "🪙 РЕШКА";
        
        await client.sendMessage(chatId, { 
            message: `${side.split(" ")[0]} *${side}* ${side.split(" ")[0]}\n\nВыпало: ${side.split(" ")[1]}`,
            parseMode: "markdown"
        });
    },
    
    // ========== КОСТИ ==========
    "dice": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        const dice1 = Math.floor(Math.random() * 6) + 1;
        const dice2 = Math.floor(Math.random() * 6) + 1;
        const total = dice1 + dice2;
        
        let message = `🎲 *БРОСОК КОСТЕЙ* 🎲\n\n`;
        message += `Кубик 1: ${dice1}  |  Кубик 2: ${dice2}\n`;
        message += `📊 *Сумма:* ${total}\n`;
        
        if (total === 12) message += `\n✨ *ДЖЕКПОТ!* ✨`;
        else if (total === 2) message += `\n💀 *Не повезло...* 💀`;
        else if (total >= 10) message += `\n🎉 *Отличный бросок!* 🎉`;
        
        await client.sendMessage(chatId, { message, parseMode: "markdown" });
    },
    
    // ========== РАНДОМНОЕ ЧИСЛО ==========
    "random": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        let min = 1, max = 100;
        
        if (args) {
            const numbers = args.split(" ");
            if (numbers.length === 2) {
                min = parseInt(numbers[0]);
                max = parseInt(numbers[1]);
            } else if (numbers.length === 1) {
                max = parseInt(numbers[0]);
            }
        }
        
        if (isNaN(min) || isNaN(max) || min >= max) {
            await client.sendMessage(chatId, { message: "❌ Используй: .random [min] [max]  (например: .random 1 100)" });
            return;
        }
        
        const result = Math.floor(Math.random() * (max - min + 1)) + min;
        await client.sendMessage(chatId, { message: `🎲 Случайное число от ${min} до ${max}: *${result}*`, parseMode: "markdown" });
    },
    
    // ========== ШУТКА ==========
    "joke": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        const jokes = [
            "Почему программисты путают Хэллоуин и Рождество? Потому что 31 Oct = 25 Dec!",
            "Сколько программистов нужно, чтобы заменить лампочку? Ни одного, это аппаратная проблема!",
            "- Почему ты такой грустный?\n- Жена ушла к другому...\n- Забей! У тебя есть 404 ошибка - жена не найдена!",
            "Java и JavaScript — это как машина и коврик для мыши.",
            "Алкоголь — это костыль для социального программирования.",
            "- Доктор, я себя чувствую бинарным файлом!\n- Почему?\n- Меня постоянно кто-то исполняет!",
            "Лучший способ выучить новый язык программирования — сказать что ты его знаешь и пойти на собеседование."
        ];
        
        const joke = jokes[Math.floor(Math.random() * jokes.length)];
        await client.sendMessage(chatId, { message: `😂 *ШУТКА ДНЯ* 😂\n\n${joke}`, parseMode: "markdown" });
    },
    
    // ========== МЕМ ==========
    "meme": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        const memes = [
            "https://i.imgflip.com/1bij.jpg",
            "https://i.imgflip.com/26am.jpg", 
            "https://i.imgflip.com/39t1.jpg",
            "https://memeboard.ru/content/images/2022/03/facepalm-1.jpg"
        ];
        
        const randomMeme = memes[Math.floor(Math.random() * memes.length)];
        await client.sendMessage(chatId, { message: `🎭 *МЕМ* 🎭\n\n${randomMeme}`, parseMode: "markdown" });
    },
    
    // ========== КАЛЬКУЛЯТОР ЛЮБВИ ==========
    "love": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        let target = args;
        
        if (!target) {
            await client.sendMessage(chatId, { message: "❌ Используй: .love [имя]\nНапример: .love @username" });
            return;
        }
        
        const percent = Math.floor(Math.random() * 100) + 1;
        
        let message = `💕 *КАЛЬКУЛЯТОР ЛЮБВИ* 💕\n\n`;
        message += `Совместимость с ${target}:\n`;
        message += `█`.repeat(Math.floor(percent / 5)) + `░`.repeat(20 - Math.floor(percent / 5)) + ` ${percent}%\n\n`;
        
        if (percent >= 80) message += `✨ Идеальная пара! Ждите свадьбу! 💍`;
        else if (percent >= 60) message += `🌸 У вас есть шанс! Действуйте! 💪`;
        else if (percent >= 40) message += `💛 Хорошие друзья, но не больше...`;
        else if (percent >= 20) message += `💔 Лучше останьтесь друзьями...`;
        else message += `💀 Ты уверен, что знаешь этого человека?`;
        
        await client.sendMessage(chatId, { message, parseMode: "markdown" });
    },
    
    // ========== ПРЕДСКАЗАНИЕ ==========
    "8ball": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        
        if (!args) {
            await client.sendMessage(chatId, { message: "❌ Задай вопрос магическому шару!\nНапример: .8ball Я сегодня выиграю?" });
            return;
        }
        
        const answers = [
            "🎱 Да, определенно!", "🎱 Нет", "🎱 Возможно", "🎱 Спроси позже", 
            "🎱 Шансы высоки", "🎱 Маловероятно", "🎱 Определенно да!", 
            "🎱 Лучше не сейчас", "🎱 Все знаки говорят ДА", "🎱 Жди и увидишь"
        ];
        
        const answer = answers[Math.floor(Math.random() * answers.length)];
        await client.sendMessage(chatId, { message: `🎱 *Магический шар говорит:*\n\n${answer}`, parseMode: "markdown" });
    },
    
    // ========== БАЛАНС ==========
    "balance": async (client, event, args, db) => {
        const chatId = event.message.chatId;
        
        if (!db.points) db.points = {};
        
        let userId = event.message.senderId;
        let username = "Ты";
        
        try {
            const sender = await event.message.getSender();
            if (sender && sender.firstName) username = sender.firstName;
        } catch(e) {}
        
        if (!db.points[userId]) db.points[userId] = 0;
        
        await client.sendMessage(chatId, { message: `💰 *Баланс ${username}:* ${db.points[userId]} очков\n\n🎯 Зарабатывай очки за каждые 10 сообщений!`, parseMode: "markdown" });
    }
};

export const onLoad = async (client, db) => {
    console.log("🎮 GAME PLUGIN загружен!");
    console.log("  .roulette - Русская рулетка");
    console.log("  .coin - Орёл/Решка");
    console.log("  .dice - Бросить кости");
    console.log("  .random - Случайное число");
    console.log("  .joke - Шутка дня");
    console.log("  .meme - Рандомный мем");
    console.log("  .love - Калькулятор любви");
    console.log("  .8ball - Магический шар");
    console.log("  .balance - Твой баланс");
    
    if (!db.points) db.points = {};
};