import assert from 'node:assert/strict';
import { WorkflowEngine } from "../engine.js";
const workflows = [
    {
        name: "discovery",
        steps: [
            { id: "1", skill: "identify" },
            { id: "2", skill: "extract" },
        ],
    },
];
const runner = async (skillId, input) => {
    if (skillId === "identify") {
        return { ok: true };
    }
    if (skillId === "extract") {
        const msg = input.message;
        if (!msg.includes("Đà Lạt")) {
            return {
                ok: true,
                needUserInput: {
                    question: "Bạn đi đâu?",
                    missing: ["location"],
                },
            };
        }
        return { ok: true };
    }
    return { ok: false };
};
async function main() {
    const engine = new WorkflowEngine(workflows, runner);
    const res1 = await engine.run("discovery", "Tôi đi chơi", { userId: "1" });
    assert.equal(res1.type, "ask");
    const res2 = await engine.run("discovery", "Tôi đi Đà Lạt", { userId: "1" });
    assert.equal(res2.type, "inform");
    console.log("OK");
}
main();
