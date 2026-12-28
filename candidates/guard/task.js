// Original combined Guard exercise only.
window.GuardTaskMarkup = `
      <h2>Questions</h2>
      <p>Network operators need to modify device configurations to satisfy additional network specifications.</p>
      <p><strong>Select all changes that preserve the previously verified fault-tolerant reachability specification.</strong></p>
      <p class="task-note">Consider each change independently.</p>
      <div class="guard-columns" id="changeQuestions">
        <div class="question-modes" id="questionModes" role="group" aria-label="Choose a question">
          <button type="button" aria-pressed="true" aria-controls="question1">Q1</button>
          <button type="button" aria-pressed="false" aria-controls="question2">Q2</button>
          <button type="button" aria-pressed="false" aria-controls="question3">Q3</button>
        </div>
        <section id="failurePanel" aria-label="Failure scenarios">
          <h3>F · Failure scenarios</h3>
          <div class="question-modes expanded-questions" id="scenarioSwitch" role="group" aria-label="Choose a failure scenario">
            <button type="button" aria-pressed="true" aria-controls="question1">Q1</button>
            <button type="button" aria-pressed="false" aria-controls="question2">Q2</button>
          </div>
          <div id="question1">
            <p class="question-context">Suppose the D–X and B–X links fail simultaneously while all other links remain operational.</p>
            <div class="option-list" id="failureDX" role="group" aria-label="Q1 · D–X and B–X failures"></div>
          </div>
          <div id="question2" hidden>
            <p class="question-context">Suppose the primary link between D and X and the link between A and X go down at the same time. All other links remain operational.</p>
            <div class="option-list" id="failureDXAX" role="group" aria-label="Q2 · D–X and A–X failures"></div>
          </div>
        </section>
        <section id="globalPanel" aria-label="Global changes">
          <h3>Global changes</h3>
          <div class="question-modes expanded-questions"><span class="question-label">Q3</span></div>
          <div id="question3">
            <p class="question-context">Suppose the network must meet the specification when all links are operational and whenever any one or two links go down.</p>
            <div class="option-list" id="globalOptions" role="group" aria-label="Q3 · Global changes"></div>
          </div>
        </section>
      </div>
`;
