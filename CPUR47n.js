// Save this code as a .js file (e.g., computer_components.js) or host it online.
// This mod adds realistic, logic-driven computer components to Sandboxels.

// 1. Create the CPU Element
elements.cpu = {
    color: "#5a5a5a",
    behavior: behaviors.WALL,
    category: "machines",
    desc: "Central Processing Unit. Executes data flow. Conducts electricity only when receiving a signal from ROM.",
    conduct: 0.1,
    hardness: 1,
    tick: function(pixel) {
        // Check surrounding pixels for active instructions (ROM) and power (Clock)
        let hasInstruction = false;
        let hasPower = false;

        for (let i = 0; i < neighbors.length; i++) {
            let nX = pixel.x + neighbors[i][0];
            let nY = pixel.y + neighbors[i][1];
            if (isEmpty(nX, nY, true)) continue;
            
            let neighborPixel = pixelMap[nX][nY];
            
            // If adjacent to active ROM instruction
            if (neighborPixel.element === "rom" && neighborPixel.charge > 0) {
                hasInstruction = true;
            }
            // If adjacent to active Clock signal
            if (neighborPixel.element === "clock" && neighborPixel.charge > 0) {
                hasPower = true;
            }
        }

        // Logic Gate execution: If both conditions are met, the CPU fires a data signal
        if (hasInstruction && hasPower) {
            pixel.charge = 4; // Generate an electrical charge output
        }
    }
};

// 2. Create the ROM Element (Read-Only Memory / Instruction Register)
elements.rom = {
    color: "#0055ff",
    behavior: behaviors.WALL,
    category: "machines",
    desc: "Read-Only Memory. Stores executable instructions. Toggle its state by clicking it with a Switch.",
    conduct: 0,
    hardness: 1,
    tick: function(pixel) {
        // ROM acts as a stable binary flag (1 or 0)
        // It maintains its charge state until shifted by an external input
        if (pixel.charge > 0) {
            pixel.color = "#33ccff"; // Visual active state (Binary 1)
        } else {
            pixel.color = "#0055ff"; // Visual idle state (Binary 0)
        }
    }
};

// 3. Create the System Clock Element
elements.clock = {
    color: "#ff3300",
    behavior: behaviors.WALL,
    category: "machines",
    desc: "System Clock. Generates rhythmic electrical pulses to synchronize processing cycles.",
    conduct: 1,
    hardness: 1,
    cooldown: 0,
    tick: function(pixel) {
        if (pixel.cooldown > 0) {
            pixel.cooldown--;
            pixel.charge = 0;
        } else {
            pixel.charge = 5; // Pulse power
            pixel.cooldown = 4; // Wait 4 ticks before the next clock cycle pulse
        }
    }
};
