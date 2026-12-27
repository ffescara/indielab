function ActionLineChart() {
  return (
    <figure className="post-figure">
      <svg viewBox="0 0 640 400" role="img" aria-labelledby="action-line-title">
        <title id="action-line-title">Chart of motivation against ability. A curved action line falls from high motivation and low ability to low motivation and high ability. Prompts succeed above the line and fail below it.</title>
        <path className="chart-zone" d="M92 24 C 110 220, 260 306, 616 318 L616 24 Z" />
        <path className="chart-axis" d="M64 24 V348 H616" />
        <path className="chart-line" d="M92 24 C 110 220, 260 306, 616 318" />
        <circle className="chart-dot" cx="430" cy="128" r="8" />
        <text x="446" y="133">Prompt works</text>
        <circle className="chart-dot chart-dot-off" cx="112" cy="290" r="8" />
        <text x="128" y="295">Prompt fails</text>
        <text className="chart-strong" x="372" y="268">Action line</text>
        <text x="64" y="378">Hard to do</text>
        <text x="616" y="378" textAnchor="end">Easy to do</text>
        <text className="chart-strong" x="340" y="378" textAnchor="middle">Ability</text>
        <text className="chart-strong" transform="translate(40 186) rotate(-90)" textAnchor="middle">Motivation</text>
      </svg>
      <figcaption>Our drawing of the model. The same prompt succeeds or fails depending on which side of the line a person is on.</figcaption>
    </figure>
  );
}

export default function FoggBehaviorModel() {
  return (
    <>
      <p>A sensor dashboard can be accurate, fast, and well designed, and still sit unopened. When that happens, the usual reaction is to add features or send more notifications. The Fogg Behavior Model (FBM) offers a better first step: work out which ingredient of the behavior is missing.</p>
      <p>The model comes from Dr. BJ Fogg, who founded the Behavior Design Lab at Stanford University. It fits in one line:</p>
      <p className="post-formula"><strong>B = MAP</strong><span>Behavior happens when Motivation, Ability, and a Prompt come together at the same moment.</span></p>
      <p>If the behavior does not happen, at least one of the three was missing. That makes the model useful as a checklist as well as a theory.</p>

      <h2>The action line</h2>
      <p>Motivation and ability compensate for each other. People will do something hard when they badly want to, and something they barely care about when it takes no effort. The curve below marks the boundary.</p>
      <ActionLineChart />
      <p>Above the line, a prompt leads to action. Below it, the same prompt is ignored, or becomes an annoyance. You move someone across the line by raising motivation, by making the task easier, or both.</p>

      <h2>Motivation: do they want to?</h2>
      <p>Fogg describes three core motivators, each with two sides:</p>
      <ul>
        <li><strong>Sensation:</strong> pleasure and pain.</li>
        <li><strong>Anticipation:</strong> hope and fear.</li>
        <li><strong>Belonging:</strong> acceptance and rejection.</li>
      </ul>
      <p>Motivation rises and falls. While it is high, people can take on hard, one-off steps such as installing a device. Once it drops, only easy things get done, so the everyday use of a product shouldn’t depend on enthusiasm.</p>

      <h2>Ability: can they do it right now?</h2>
      <p>Ability is about how simple the task is for this person at this moment. Any of these can be the thing they are short of:</p>
      <ul>
        <li>Time</li>
        <li>Money</li>
        <li>Physical effort</li>
        <li>Mental effort</li>
        <li>Fit with their existing routine</li>
      </ul>
      <p>The scarcest one decides how hard the task feels. Cutting a form from ten fields to three does little if the real obstacle is that the operator is wearing gloves.</p>
      <p>There are three ways to raise ability: train people, give them a better tool, or shrink the task. Fogg calls training the hard path, because most people resist learning new things. Shrinking the task is the approach behind his Tiny Habits method.</p>

      <h2>Prompt: does something tell them to act?</h2>
      <p>Without a prompt, nothing happens, however willing and able the person is. Fogg called this element a trigger until late 2017, and older articles still use that word. There are three types, each suited to a different situation:</p>
      <div className="post-table" tabIndex={0} role="region" aria-label="Types of prompt">
        <table>
          <thead><tr><th scope="col">Prompt</th><th scope="col">Use it when</th><th scope="col">What it does</th></tr></thead>
          <tbody>
            <tr><th scope="row">Spark</th><td>The task is easy, but motivation is low</td><td>Gives a reason to act</td></tr>
            <tr><th scope="row">Facilitator</th><td>Motivation is high, but the task is hard</td><td>Makes the next step easier</td></tr>
            <tr><th scope="row">Signal</th><td>Both are already high</td><td>Simply reminds</td></tr>
          </tbody>
        </table>
      </div>

      <h2>A worked example</h2>
      <p>Imagine a factory where a vibration sensor detects a failing bearing. The target behavior is specific: the technician on shift opens a work order within ten minutes. The alerts are being ignored. Check the three elements in this order, from the cheapest fix to the most expensive:</p>
      <ol>
        <li><strong>Prompt.</strong> Does the alert reach the technician on shift, or a shared inbox nobody reads at night?</li>
        <li><strong>Ability.</strong> Does it name the machine and open a pre-filled work order, or does the technician have to log in and search?</li>
        <li><strong>Motivation.</strong> Do they trust the alert? Ten false alarms last week will undo any amount of good interface design.</li>
      </ol>
      <p>Teams often start at the bottom of this list, with training sessions and reminders about why the system matters. Rerouting the alert may be all it takes.</p>

      <h2>Where to be careful</h2>
      <p>The model explains one behavior at one moment. “Use the app more” is too vague to analyze; “log today’s reading before leaving the site” is not. It also won’t tell you whether a behavior is good for the person doing it. The same three levers can support a healthy routine or feed a compulsive one, so decide first whether people would thank you for the result.</p>

      <h2>Try it on your own product</h2>
      <ol>
        <li>Write down one behavior: who does what, and when.</li>
        <li>Find a real moment when it should have happened and didn’t.</li>
        <li>Ask whether there was a prompt, whether the task was easy enough, and whether the person wanted to do it.</li>
        <li>Fix the first missing element, then watch what changes.</li>
      </ol>
      <p>Tony Fadell reaches a similar place from the hardware side: his team at Nest found that part of what made installation slow was hunting for a screwdriver. More on that in our <a href="/blog/build-tony-fadell/">summary of Build</a>.</p>

      <h2>Sources</h2>
      <ul>
        <li><a href="https://www.behaviormodel.org/">Fogg Behavior Model</a>, BJ Fogg’s official site, including its pages on <a href="https://www.behaviormodel.org/motivation">motivation</a>, <a href="https://www.behaviormodel.org/ability">ability</a>, and <a href="https://www.behaviormodel.org/prompts">prompts</a></li>
        <li><a href="https://behaviordesign.stanford.edu/resources/fogg-behavior-model">Stanford Behavior Design Lab: Fogg Behavior Model</a></li>
      </ul>
      <p className="post-note">The factory example is ours and is hypothetical.</p>
    </>
  );
}
