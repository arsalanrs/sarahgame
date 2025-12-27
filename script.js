const gameState = {
    currentScene: "mailbox",
    choices: [],
    path: [],
    openedLetters: []
};

const letterContent = {
    hair: {
        title: "About Your Hair",
        text: "Sarah, your hair...\n\nI could write pages about the way it falls, the way it catches light, the way it moves when you laugh.\n\nIt's soft in ways that make me want to run my fingers through it for hours. The way it frames your face, the way it smells after you've been outside—like sunshine and something uniquely you.\n\nI remember watching you play with it when you're thinking, twisting strands around your fingers. I remember how it feels against my skin when you're close.\n\nYour hair is beautiful, yes, but it's also a part of you that I notice in the smallest moments. The way it gets messy when you're focused, the way you tuck it behind your ear when you're nervous.\n\nEvery strand tells a story, and I wanted to remember them all."
    },
    eyes: {
        title: "About Your Eyes",
        text: "Sarah, your eyes...\n\nThey're the kind that make you forget what you were saying. The kind that hold entire conversations without words.\n\nI could get lost in them—and I have, more times than I can count. The way they light up when you're excited, the way they soften when you're tired, the way they sparkle when you're trying not to laugh.\n\nLooking into your eyes felt like coming home. Like seeing something I'd been searching for without knowing it.\n\nThey're beautiful, obviously. But more than that, they're expressive. They tell me everything you're feeling, even when you think you're hiding it.\n\nI miss getting lost in them. I miss the way you'd look at me, really look at me, like you were seeing all of me and still choosing to stay.\n\nYour eyes are windows to everything I loved about you."
    },
    nose: {
        title: "About Your Nose",
        text: "Sarah, your nose...\n\nOkay, this might sound silly, but I noticed your nose. The way it crinkles when you laugh, the way you scrunch it up when something smells weird, the way it's perfectly yours.\n\nIt's cute. Adorably cute. The kind of nose that makes me want to kiss the tip of it just to see you smile.\n\nI remember watching you from the side, seeing your profile, and thinking how perfectly you're put together. Every feature, every detail, every little thing that makes you... you.\n\nYour nose is part of what makes your face yours. Part of what makes you beautiful in that way that's both sexy and sweet, both playful and perfect.\n\nI notice the little things, Sarah. And your nose? It's one of those little things that made me fall harder.\n\nThe way you'd wrinkle it when you were thinking, the way it looks when you're sleeping, the way it's just... you.\n\nI miss all of it."
    }
};

const letterChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
const specialTexts = ["shrink o neil", "doofus", "dumbass", "padme", "bubbles", "bubblegum", "booboo", "spongebob", "doraemon", "dory", "QURESHI"];

function createFloatingLetters() {
    const lettersContainer = document.getElementById('letters-background');
    
    // Create horizontal lines at different vertical positions
    const horizontalLines = [];
    for (let i = 0; i < 12; i++) {
        horizontalLines.push((i + 1) * (100 / 13)); // Distribute evenly across screen height
    }
    
    function addLetter() {
        const letter = document.createElement('div');
        const letterType = Math.random();
        
        // Prioritize special texts
        if (letterType < 0.7) {
            letter.className = 'letter letter-word';
            letter.textContent = specialTexts[Math.floor(Math.random() * specialTexts.length)];
        } else if (letterType < 0.85) {
            letter.className = 'letter letter-medium';
            letter.textContent = letterChars[Math.floor(Math.random() * letterChars.length)];
        } else {
            letter.className = 'letter letter-small';
            letter.textContent = letterChars[Math.floor(Math.random() * letterChars.length)];
        }
        
        // Position at a random horizontal line
        const lineIndex = Math.floor(Math.random() * horizontalLines.length);
        letter.style.top = horizontalLines[lineIndex] + '%';
        letter.style.left = '0';
        
        // Move from left to right continuously
        const duration = 20 + Math.random() * 15; // 20-35 seconds
        letter.style.animation = `moveRight ${duration}s infinite linear`;
        
        lettersContainer.appendChild(letter);
    }
    
    // Initial burst
    for (let i = 0; i < 30; i++) {
        setTimeout(() => addLetter(), i * 300);
    }
    
    // Continuous flow - focus on special texts
    setInterval(() => {
        const specialLetter = document.createElement('div');
        specialLetter.className = 'letter letter-word';
        specialLetter.textContent = specialTexts[Math.floor(Math.random() * specialTexts.length)];
        
        const lineIndex = Math.floor(Math.random() * horizontalLines.length);
        specialLetter.style.top = horizontalLines[lineIndex] + '%';
        specialLetter.style.left = '0';
        
        const duration = 18 + Math.random() * 12;
        specialLetter.style.animation = `moveRight ${duration}s infinite linear`;
        
        lettersContainer.appendChild(specialLetter);
    }, 1000);
    
    // Also add some regular letters occasionally
    setInterval(() => {
        addLetter();
    }, 2000);
}

const scenes = {
    1: {
        title: "The Beginning",
        text: "Before anything else, there was just you, Sarah.\nGoing about your day.\nNot knowing someone was about to notice.",
        choices: [
            { text: "Take your time", nextScene: 2, choiceId: "take_time" },
            { text: "Step forward", nextScene: 2, choiceId: "step_forward" }
        ]
    },
    2: {
        title: "DOW Hospital",
        text: getScene2Text,
        choices: [
            { text: "Feel curious", nextScene: 3, choiceId: "feel_curious" },
            { text: "Feel cautious", nextScene: 3, choiceId: "feel_cautious" }
        ]
    },
    3: {
        title: "The Dark Road",
        text: getScene3Text,
        choices: [
            { text: "Trust your instinct", nextScene: 4, choiceId: "trust_instinct" },
            { text: "Move carefully", nextScene: 4, choiceId: "move_carefully" }
        ]
    },
    4: {
        title: "The Staircase",
        text: getScene4Text,
        choices: [
            { text: "Sit and talk", nextScene: 5, choiceId: "sit_talk" },
            { text: "Sit and feel understood", nextScene: 5, choiceId: "feel_understood" }
        ]
    },
    5: {
        title: "Bowling Night",
        text: getScene5Text,
        choices: [
            { text: "Enjoy the moment", nextScene: 6, choiceId: "enjoy_moment" },
            { text: "Enjoy being yourself", nextScene: 6, choiceId: "enjoy_yourself" }
        ]
    },
    6: {
        title: "Ice Skating",
        text: getScene6Text,
        choices: [
            { text: "Accept help", nextScene: 7, choiceId: "accept_help" },
            { text: "Trust yourself", nextScene: 7, choiceId: "trust_yourself" }
        ]
    },
    7: {
        title: "Distance",
        text: getScene7Text,
        choices: [
            { text: "Reach out", nextScene: 8, choiceId: "reach_out" },
            { text: "Take space without disconnecting", nextScene: 8, choiceId: "take_space" }
        ]
    },
    8: {
        title: "Bear Mountain",
        text: getScene8Text,
        choices: [
            { text: "Push forward", nextScene: 9, choiceId: "push_forward" },
            { text: "Pause and breathe", nextScene: 9, choiceId: "pause_breathe" }
        ]
    },
    9: {
        title: "Hollywood",
        text: getScene9Text,
        choices: [
            { text: "Own your dreams", nextScene: 10, choiceId: "own_dreams" },
            { text: "Grow into them slowly", nextScene: 10, choiceId: "grow_slowly" }
        ]
    },
    10: {
        title: "Star Wars Moment",
        text: getScene10Text,
        choices: [
            { text: "Continue", nextScene: 11, choiceId: "star_wars" }
        ]
    },
    11: {
        title: "The Break",
        text: getBreakupText,
        choices: [
            { text: "Continue", nextScene: 12, choiceId: "continue" }
        ]
    },
    12: {
        title: "The Patch-Up",
        text: getPatchupText,
        choices: [
            { text: "Start fresh", nextScene: 13, choiceId: "start_fresh" },
            { text: "Take it slow", nextScene: 13, choiceId: "take_slow" }
        ]
    },
    13: {
        title: "Aussie Burger",
        text: getAussieBurgerText,
        choices: [
            { text: "Be vulnerable", nextScene: 14, choiceId: "be_vulnerable" },
            { text: "Show patience", nextScene: 14, choiceId: "show_patience" }
        ]
    },
    14: {
        title: "Learning to Trust",
        text: getTrustText,
        choices: [
            { text: "Continue", nextScene: "ending", choiceId: "continue_trust" }
        ]
    },
    ending: {
        title: "The Message",
        text: getEndingText,
        choices: []
    }
};

function getScene2Text() {
    return "Some places stay with you because of how you felt there, Sarah.\nNot because of what they were.\n\nThe moment feels slightly awkward. Real.";
}

function getScene3Text() {
    const feltCurious = gameState.choices.includes("feel_curious");
    if (feltCurious) {
        return "You didn't know where this road would lead, Sarah.\nYou just knew you were brave enough to walk it.\n\nYour curiosity led you here. Trusting your instinct feels natural.";
    }
    return "You didn't know where this road would lead, Sarah.\nYou just knew you were brave enough to walk it.\n\nYour caution served you well. Moving carefully, you notice everything.";
}

function getScene4Text() {
    const trustedInstinct = gameState.choices.includes("trust_instinct");
    if (trustedInstinct) {
        return "Some places feel safe not because they are quiet, Sarah,\nbut because someone stayed.\n\nYou've learned to trust yourself. Sitting and talking feels right.";
    }
    return "Some places feel safe not because they are quiet, Sarah,\nbut because someone stayed.\n\nYou've learned to move carefully. Sitting and feeling understood is enough.";
}

function getScene5Text() {
    const feltUnderstood = gameState.choices.includes("feel_understood");
    if (feltUnderstood) {
        return "You laughed without trying, Sarah.\nAnd I remember thinking how easy it felt.\n\nYou didn't have to impress anyone. You could just enjoy being yourself.";
    }
    return "You laughed without trying, Sarah.\nAnd I remember thinking how easy it felt.\n\nYou were fully present, enjoying each moment as it came.";
}

function getScene6Text() {
    const enjoyedYourself = gameState.choices.includes("enjoy_yourself");
    if (enjoyedYourself) {
        return "Balance isn't about never falling, Sarah.\nIt's about knowing someone won't let go.\n\nYou've learned to trust yourself. Accepting help doesn't mean weakness.";
    }
    return "Balance isn't about never falling, Sarah.\nIt's about knowing someone won't let go.\n\nYou've learned to trust yourself completely. You know your own strength.";
}

function getScene7Text() {
    const acceptedHelp = gameState.choices.includes("accept_help");
    if (acceptedHelp) {
        return "You carried more than distance, Sarah.\nYou carried effort.\n\nLate nights. Time zones. Missing each other.\n\nYou reached out, even when it was hard.";
    }
    return "You carried more than distance, Sarah.\nYou carried effort.\n\nLate nights. Time zones. Missing each other.\n\nYou took space without disconnecting. You respected your own needs.";
}

function getScene8Text() {
    const reachedOut = gameState.choices.includes("reach_out");
    if (reachedOut) {
        return "You kept going, Sarah.\nEven when no one was watching.\n\nYou pushed forward, showing strength I admired.";
    }
    return "You kept going, Sarah.\nEven when no one was watching.\n\nYou paused and breathed when you needed to. That's strength too.";
}

function getScene9Text() {
    const pushedForward = gameState.choices.includes("push_forward");
    if (pushedForward) {
        return "You chased something bigger than fear, Sarah.\nAnd I believed in you before you believed in yourself.\n\nYou owned your dreams. You claimed them.";
    }
    return "You chased something bigger than fear, Sarah.\nAnd I believed in you before you believed in yourself.\n\nYou grew into them slowly, at your own pace. No pressure. Only support.";
}

function getScene10Text() {
    const ownedDreams = gameState.choices.includes("own_dreams");
    if (ownedDreams) {
        return "Loving someone means loving what they love, Sarah.\n\nYou stepped into my interests with open arms.\n\nStar Wars became our thing. Our moment.";
    }
    return "Loving someone means loving what they love, Sarah.\n\nYou stepped into my interests with curiosity.\n\nStar Wars became our thing. Our moment.";
}

function getBreakupText() {
    return "We broke up, Sarah.\n\nBut here's what I need you to know:\n\nEverything was bright because of you.\nEvery moment, every memory, every choice.\n\nYou brought light into my life in ways I didn't know were possible.\n\nAnd I couldn't live without you.\n\nNot because I'm dependent.\nBut because you showed me what it means to truly see someone.\n\nTo notice. To care. To remember.\n\nThis story isn't about what happened.\nIt's about how it felt.\n\nAnd it felt like everything, Sarah.\nBecause of you.";
}

function getPatchupText() {
    return "But then...\n\nWe found our way back.\n\nNot because it was easy.\nNot because we forgot what happened.\n\nBut because what we had was worth fighting for.\n\nYou, Sarah, were worth fighting for.\n\nWe decided to try again.\nTo rebuild.\nTo trust again.\n\nIt wasn't perfect.\nIt wasn't immediate.\n\nBut it was real.\n\nAnd that's what mattered.";
}

function getAussieBurgerText() {
    const startedFresh = gameState.choices.includes("start_fresh");
    if (startedFresh) {
        return "Aussie Burger became our place, Sarah.\n\nNot because the food was special—though it was good.\n\nBut because it was where we learned to be together again.\n\nWhere we laughed without the weight of everything that happened.\n\nWhere we remembered why we fell in love in the first place.\n\nYou ordered your usual.\nI ordered mine.\n\nAnd for a moment, everything felt normal.\n\nNot perfect.\nNot fixed.\n\nBut normal.\n\nAnd normal felt like everything.";
    }
    return "Aussie Burger became our place, Sarah.\n\nWe took it slow.\n\nEvery conversation mattered.\nEvery moment of silence was okay.\n\nWe didn't rush.\nWe didn't pretend everything was fine.\n\nWe just... were.\n\nTogether.\n\nEating burgers.\nTalking about nothing and everything.\n\nLearning to be us again.\n\nOne bite at a time.";
}

function getTrustText() {
    const wasVulnerable = gameState.choices.includes("be_vulnerable");
    if (wasVulnerable) {
        return "Trust doesn't come back overnight, Sarah.\n\nBut we learned.\n\nYou showed me your vulnerability.\nI showed you mine.\n\nWe talked about what hurt.\nWe talked about what scared us.\n\nWe didn't hide.\nWe didn't pretend.\n\nWe just... were honest.\n\nAnd honesty, it turns out, is the foundation of trust.\n\nYou trusted me enough to be vulnerable.\nI trusted you enough to listen.\n\nAnd slowly, carefully, we rebuilt what we had.\n\nNot the same.\nBut maybe better.\n\nBecause now we knew what it cost.\n\nAnd we chose it anyway.";
    }
    return "Trust doesn't come back overnight, Sarah.\n\nBut we learned.\n\nYou showed me patience.\nI showed you mine.\n\nWe didn't rush.\nWe didn't force it.\n\nWe just... gave each other time.\n\nTime to heal.\nTime to understand.\nTime to trust again.\n\nAnd patience, it turns out, is the foundation of trust.\n\nYou trusted me enough to be patient.\nI trusted you enough to wait.\n\nAnd slowly, carefully, we rebuilt what we had.\n\nNot the same.\nBut maybe better.\n\nBecause now we knew what it cost.\n\nAnd we chose it anyway.";
}

function getEndingText() {
    const pacingChoices = gameState.choices.filter(c =>
        c === "take_time" || c === "move_carefully" || c === "pause_breathe" || c === "grow_slowly"
    ).length;
    
    const forwardChoices = gameState.choices.filter(c =>
        c === "step_forward" || c === "trust_instinct" || c === "push_forward" || c === "own_dreams"
    ).length;
    
    let endingMessage = "You didn't play this perfectly, Sarah.\n\nYou played it honestly.\n\n";
    
    if (pacingChoices > forwardChoices) {
        endingMessage += "You took your time. You moved carefully. You grew at your own pace.\n\n";
    } else if (forwardChoices > pacingChoices) {
        endingMessage += "You stepped forward. You trusted your instincts. You owned your dreams.\n\n";
    } else {
        endingMessage += "You found balance. You moved forward when ready, paused when needed.\n\n";
    }
    
    const reachedOut = gameState.choices.includes("reach_out");
    const tookSpace = gameState.choices.includes("take_space");
    
    if (reachedOut) {
        endingMessage += "You reached out, even across distance. You showed up.\n\n";
    } else if (tookSpace) {
        endingMessage += "You took space without disconnecting. You respected your needs.\n\n";
    }
    
    const startedFresh = gameState.choices.includes("start_fresh");
    const tookSlow = gameState.choices.includes("take_slow");
    const wasVulnerable = gameState.choices.includes("be_vulnerable");
    const showedPatience = gameState.choices.includes("show_patience");
    
    endingMessage += "We broke up.\n\nBut we found our way back.\n\n";
    
    if (startedFresh) {
        endingMessage += "You chose to start fresh. To give us another chance.\n\n";
    } else if (tookSlow) {
        endingMessage += "You chose to take it slow. To rebuild carefully.\n\n";
    }
    
    if (wasVulnerable) {
        endingMessage += "You were vulnerable. You trusted me with your heart again.\n\n";
    } else if (showedPatience) {
        endingMessage += "You showed patience. You gave us time to heal.\n\n";
    }
    
    endingMessage += "Aussie Burger became our place.\n\nWhere we learned to trust again.\n\n";
    
    endingMessage += "I saw your courage.\nYour softness.\nYour strength.\n\n";
    
    endingMessage += "This wasn't about choices.\n\nIt was about you.\n\nAnd I'd choose you—every time.";
    
    return endingMessage;
}

function openMailbox() {
    const mailboxDoor = document.getElementById('mailbox-door');
    const mailboxFlag = document.getElementById('mailbox-flag');
    const mailboxContainer = document.getElementById('mailbox-container');
    const textContainer = document.getElementById('text-container');
    
    mailboxDoor.classList.remove('closed');
    mailboxDoor.classList.add('open');
    mailboxFlag.classList.add('raised');
    
    setTimeout(() => {
        mailboxContainer.classList.add('mailbox-hidden');
        textContainer.classList.remove('hidden');
        setTimeout(() => {
            gameState.currentScene = 1;
            renderScene(1);
        }, 300);
    }, 1000);
}

function renderScene(sceneId) {
    const scene = scenes[sceneId];
    if (!scene) return;
    
    const titleEl = document.getElementById('scene-title');
    const textEl = document.getElementById('scene-text');
    const choicesEl = document.getElementById('choices-container');
    
    titleEl.textContent = scene.title;
    textEl.textContent = typeof scene.text === 'function' 
        ? scene.text() 
        : scene.text;
    
    choicesEl.innerHTML = '';
    
    if (scene.choices && scene.choices.length > 0) {
        scene.choices.forEach(choice => {
            const button = document.createElement('button');
            button.className = 'choice-button';
            button.textContent = choice.text;
            button.addEventListener('click', () => makeChoice(choice));
            choicesEl.appendChild(button);
        });
    } else {
        const restartButton = document.createElement('button');
        restartButton.className = 'choice-button';
        restartButton.textContent = "Read Again";
        restartButton.addEventListener('click', () => {
            gameState.currentScene = "mailbox";
            gameState.choices = [];
            gameState.path = [];
            location.reload();
        });
        choicesEl.appendChild(restartButton);
    }
    
    titleEl.style.opacity = '0';
    textEl.style.opacity = '0';
    choicesEl.style.opacity = '0';
    
    setTimeout(() => {
        titleEl.style.animation = 'fadeIn 0.8s ease-in 0.3s forwards';
        textEl.style.animation = 'fadeIn 0.8s ease-in 0.5s forwards';
        choicesEl.style.animation = 'fadeIn 0.8s ease-in 0.7s forwards';
    }, 50);
}

function makeChoice(choice) {
    gameState.choices.push(choice.choiceId);
    gameState.path.push(choice.choiceId);
    
    const nextScene = choice.nextScene;
    
    setTimeout(() => {
        gameState.currentScene = nextScene;
        renderScene(nextScene);
    }, 300);
}

function createAchievementMailboxes() {
    const achievementsContainer = document.getElementById('achievements-container');
    const letterTypes = ['hair', 'eyes', 'nose'];
    
    // Create 3-5 achievement mailboxes at random positions
    // Avoid center area where main mailbox is (40-60% horizontally, 40-60% vertically)
    const numMailboxes = 4;
    const positions = [];
    
    for (let i = 0; i < numMailboxes; i++) {
        let x, y;
        let attempts = 0;
        do {
            // Avoid center area where text container is (20-80% horizontally, 15-85% vertically)
            const side = Math.random();
            if (side < 0.5) {
                x = 5 + Math.random() * 12; // Left side: 5-17%
            } else {
                x = 83 + Math.random() * 12; // Right side: 83-95%
            }
            
            const verticalSide = Math.random();
            if (verticalSide < 0.33) {
                y = 5 + Math.random() * 8; // Top: 5-13%
            } else if (verticalSide < 0.66) {
                y = 87 + Math.random() * 8; // Bottom: 87-95%
            } else {
                // Can be on left or right edge, but avoid center
                if (x < 17) {
                    y = 15 + Math.random() * 70; // Left edge: 15-85%
                } else {
                    y = 15 + Math.random() * 70; // Right edge: 15-85%
                }
            }
            
            attempts++;
        } while (attempts < 100 && (
            // Check if too close to center (text container area)
            (x >= 20 && x <= 80 && y >= 15 && y <= 85) ||
            positions.some(pos => Math.abs(pos.x - x) < 12 || Math.abs(pos.y - y) < 12)
        ));
        
        positions.push({ x, y });
        
        const mailbox = document.createElement('div');
        mailbox.className = 'achievement-mailbox';
        mailbox.style.left = x + '%';
        mailbox.style.top = y + '%';
        mailbox.dataset.letterType = letterTypes[i % letterTypes.length];
        
        const flag = document.createElement('div');
        flag.className = 'mini-flag';
        
        const body = document.createElement('div');
        body.className = 'mini-body';
        
        const clickMe = document.createElement('div');
        clickMe.className = 'click-me';
        clickMe.textContent = 'click on me';
        
        mailbox.appendChild(clickMe);
        mailbox.appendChild(flag);
        mailbox.appendChild(body);
        
        mailbox.addEventListener('click', (e) => {
            e.stopPropagation();
            openLetter(mailbox.dataset.letterType, mailbox);
        });
        
        achievementsContainer.appendChild(mailbox);
    }
}

function animateText(textElement, text, isTitle = false, delay = 20) {
    let index = 0;
    const container = isTitle ? document.createElement('div') : textElement;
    if (isTitle) {
        container.style.fontSize = '22px';
        container.style.color = '#8b6f47';
        container.style.fontWeight = 'bold';
        container.style.marginBottom = '15px';
        textElement.appendChild(container);
    }
    
    function addNextChar() {
        if (index < text.length) {
            const char = text[index];
            const span = document.createElement('span');
            
            if (char === '\n') {
                span.innerHTML = '<br>';
                container.appendChild(span);
            } else if (char === ' ') {
                span.innerHTML = '&nbsp;';
                container.appendChild(span);
            } else {
                span.className = 'letter-char';
                span.textContent = char;
                span.style.animationDelay = `${index * delay}ms`;
                container.appendChild(span);
            }
            
            index++;
            setTimeout(addNextChar, delay);
        } else if (isTitle) {
            // Add spacing after title
            const spacing = document.createElement('br');
            spacing.innerHTML = '<br>';
            textElement.appendChild(spacing);
        }
    }
    
    addNextChar();
}

function openLetter(letterType, mailboxElement) {
    if (gameState.openedLetters.includes(letterType)) {
        return; // Already opened
    }
    
    gameState.openedLetters.push(letterType);
    
    const letter = letterContent[letterType];
    const modal = document.getElementById('letter-modal');
    const letterText = document.getElementById('letter-text');
    
    // Clear and show modal first
    letterText.innerHTML = '';
    modal.classList.remove('hidden');
    
    // Hide the clicked mailbox
    if (mailboxElement) {
        mailboxElement.style.opacity = '0.3';
        mailboxElement.style.pointerEvents = 'none';
    }
    
    // Animate title first
    animateText(letterText, letter.title, true, 25);
    
    // Then animate body text after a short delay
    setTimeout(() => {
        animateText(letterText, letter.text, false, 20);
    }, letter.title.length * 25 + 200);
    
    // Close button
    const closeBtn = document.getElementById('close-letter');
    closeBtn.onclick = () => {
        modal.classList.add('hidden');
        letterText.innerHTML = '';
    };
    
    // Close on background click
    modal.onclick = (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
            letterText.innerHTML = '';
        }
    };
}

document.addEventListener('DOMContentLoaded', () => {
    createFloatingLetters();
    createAchievementMailboxes();
    
    // Play background music in loop
    const backgroundMusic = document.getElementById('background-music');
    backgroundMusic.volume = 0.5; // Set volume to 50%
    backgroundMusic.play().catch(error => {
        // Autoplay might be blocked, try again on user interaction
        console.log('Autoplay blocked, will play on user interaction');
    });
    
    const mailboxContainer = document.getElementById('mailbox-container');
    if (mailboxContainer) {
        mailboxContainer.addEventListener('click', (e) => {
            e.stopPropagation();
            // Ensure music plays when user interacts
            if (backgroundMusic.paused) {
                backgroundMusic.play();
            }
            openMailbox();
        });
    }
});
