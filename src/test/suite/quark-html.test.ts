import * as assert from "assert";
import { quarkSummaryReportHTML } from "../../utils/quark-html";

describe("Quark report HTML", function () {
    it("preserves Smali constructor names as visible text", function () {
        const html = quarkSummaryReportHTML({
            c0: {
                crime: "Activity & constructor",
                score: "1",
                weight: "1",
                confidence: "100%",
                api_call: {
                    "c0-f0": {
                        function: {
                            class: "Lexample/Outer$Inner",
                            method: "<init>()V",
                        },
                        apis: [
                            ["invoke-direct", "Ljava/lang/Object;-><init>()V"],
                            ["return-void"],
                        ],
                    },
                },
            },
        });

        assert.ok(html.includes("Method : &lt;init&gt;()V"));
        assert.ok(html.includes("Ljava/lang/Object;-&gt;&lt;init&gt;()V"));
        assert.ok(html.includes("Activity &amp; constructor"));
    });
});
