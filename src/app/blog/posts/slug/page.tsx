import React from 'react';
import Link from 'next/link';
import { LaTeX } from '@/components/LaTeX';
import ProjectionViews from '@/components/ProjectionViews';

const basePath = process.env.NODE_ENV === "production" ? "/elias-firisa-website" : "";

export const metadata = {
  title: 'Least Squares and Likelihood in Linear Regression',
  description: 'Three shots and some unsolicited futsal advice. Why does least squares prefer a line that gets every shot wrong?',
};

const LinearRegression = () => {
  return (
    <article className="reading-article mx-auto max-w-3xl py-12 text-[1.08rem] leading-[1.8]">
      <h1>Least Squares and Likelihood in Linear Regression</h1>
      <p className="text-sm">June 29, 2025 · Revised December 2026</p>
      <p>Say I’m playing futsal with friends. I have the ball, I’m facing the goal and, just as I’m about to shoot, someone behind me yells “Shoot!”</p>

      <p>I’ve always wondered what they think I was going to do.</p>

      <p>Anyway, say I want to find out how much I miss my target by when I have people coaching me mid-shot. I put a strip of tape down the middle of a wall, take three shots from the same spot and write down where the ball hits. Right of the tape is positive, left is negative.</p>

      <p>Here’s my entire dataset. I made up the numbers. Feel free to substitute your own teammates.</p>

      <div className="mb-6 overflow-x-auto"><table className="w-full text-left text-[.95rem] tabular-nums"><thead><tr><th scope="col" className="p-2">Shot</th><th scope="col" className="p-2">People shouting</th><th scope="col" className="p-2">Position (m)</th></tr></thead><tbody><tr className="border-t border-slate-700"><td className="p-2">1</td><td className="p-2">0</td><td className="p-2">+0.6</td></tr><tr className="border-t border-slate-700"><td className="p-2">2</td><td className="p-2">1</td><td className="p-2">+3.0</td></tr><tr className="border-t border-slate-700"><td className="p-2">3</td><td className="p-2">2</td><td className="p-2">+1.4</td></tr></tbody></table></div>

      <p>My friend looks at the second shot and says I should leave it out. I’d also like to leave it out.</p>

      <p>Look at the first and third shots. For every extra person shouting, the ball lands another 40 cm to the right. If I draw a straight line through those two points, I get</p>

      <LaTeX math={String.raw`\hat y = 0.6 + 0.4x.`} displayMode />

      <p>Here <LaTeX math={String.raw`x`} /> counts the people shouting and <LaTeX math={String.raw`\hat y`} /> is my prediction in meters. With one person shouting, I’d predict 1 meter. I got 3.</p>

      <p>So I have a line that gets two shots exactly right and misses one by 2 meters. <strong>Why would I trade it for a line that gets all three wrong?</strong></p>

      <h2>How much should one bad prediction cost me?</h2>

      <p>Let me keep the slope and move the whole line up by half a meter. Before you do any math, would you say that made the predictions better?</p>

      <div className="mb-6 overflow-x-auto"><table className="w-full text-left text-[.95rem] tabular-nums"><thead><tr><th scope="col" className="p-2">Line</th><th scope="col" className="p-2">Absolute errors (m)</th><th scope="col" className="p-2">Total (m)</th></tr></thead><tbody><tr className="border-t border-slate-700"><td className="p-2">Original</td><td className="p-2">0, 2, 0</td><td className="p-2">2</td></tr><tr className="border-t border-slate-700"><td className="p-2">Shifted</td><td className="p-2">0.5, 1.5, 0.5</td><td className="p-2">2.5</td></tr></tbody></table></div>

      <p>If I add up the distances, I’ve made things worse. I saved half a meter on the middle shot and lost half a meter on each of the other two.</p>

      <p>If I square the distances first, I get a different answer.</p>

      <LaTeX math={String.raw`\begin{aligned}\text{Original} &:\quad 0^2+2^2+0^2=4\\ \text{Shifted} &:\quad 0.5^2+1.5^2+0.5^2=2.75\end{aligned}`} displayMode />

      <p>Where did the improvement come from? Cutting the big error from 2 to 1.5 saved me <LaTeX math={String.raw`4-2.25=1.75`} />. Introducing two small errors cost me only <LaTeX math={String.raw`0.25+0.25=0.5`} />.</p>

      <p>That’s what I’m agreeing to when I use <strong>least squares</strong>. A half-meter improvement matters more to me when I’m way off target.</p>

      <h2>How far up should I move the line?</h2>

      <p>Call the amount I move it <LaTeX math={String.raw`t`} />. I’ll keep subtracting the prediction from the observation. That signed difference is the <strong>residual</strong>.</p>

      <LaTeX math={String.raw`r(t)=(-t,\ 2-t,\ -t)^\top`} displayMode />

      <p>The sum of squared residuals is</p>

      <LaTeX math={String.raw`S(t)=t^2+(2-t)^2+t^2=3t^2-4t+4.`} displayMode />

      <p>Differentiate with respect to <LaTeX math={String.raw`t`} /> and set the derivative to zero.</p>

      <LaTeX math={String.raw`S'(t)=6t-4=0 \quad\Rightarrow\quad t=\frac23.`} displayMode />

      <p>So I should move the line up by about 67 cm. The three residuals are now</p>

      <LaTeX math={String.raw`r=\left(-\frac23,\ \frac43,\ -\frac23\right)^\top.`} displayMode />

      <p>Notice how they add up to zero. If I were still underpredicting by some amount on average, I could just add that amount to every prediction.</p>

      <p>But I cheated a little. I decided to keep the slope at 0.4 because it was convenient. <strong>What if I tilt the line?</strong></p>

      <h2>Can I do better by tilting it?</h2>

      <p>For any slope <LaTeX math={String.raw`w`} /> and intercept <LaTeX math={String.raw`b`} />, my prediction for shot <LaTeX math={String.raw`i`} /> is <LaTeX math={String.raw`\hat y_i=wx_i+b`} />. I want to minimize</p>

      <LaTeX math={String.raw`S(w,b)=\sum_{i=1}^n (y_i-wx_i-b)^2.`} displayMode />

      <p>Increasing <LaTeX math={String.raw`b`} /> by a centimeter moves all three predictions by a centimeter. Increasing <LaTeX math={String.raw`w`} /> by the same amount moves the first prediction by zero, the second by one centimeter and the third by two. That’s where the extra <LaTeX math={String.raw`x_i`} /> in the derivative with respect to the slope comes from.</p>

      <LaTeX math={String.raw`\begin{aligned}\frac{\partial S}{\partial b}&=-2\sum_i r_i,\\[4pt]\frac{\partial S}{\partial w}&=-2\sum_i x_i r_i.\end{aligned}`} displayMode />

      <p>We already checked the first sum. For the second one,</p>

      <LaTeX math={String.raw`0\left(-\frac23\right)+1\left(\frac43\right)+2\left(-\frac23\right)=0.`} displayMode />

      <p>So the slope I picked happens to work. There’s a nice reason for this. Imagine rotating the line about its middle point at <LaTeX math={String.raw`x=1`} />. The prediction for the embarrassing shot stays put. The other two predictions move by equal amounts in opposite directions. Since their residuals were equal, whatever I gain on one I more than lose on the other.</p>

      <p>The best line is <LaTeX math={String.raw`\hat y=0.4x+1.2\overline{6}`} />. It gets all three shots wrong, just as promised. Its sum of squared errors is <LaTeX math={String.raw`8/3\approx 2.667`} />.</p>

      <p>Try it below. Click <strong>slide to the best fit</strong>, then drag either end of the line. Watch what happens to the sum of squares. You can also drag the orange point in the second plot.</p>

      <ProjectionViews />

      <h2>Where did that plane come from?</h2>

      <p>When I draw a line on paper I see three predictions. Suppose I give each prediction its own axis. Now the whole line gets represented by a single point with three coordinates.</p>

      <LaTeX math={String.raw`\begin{aligned}\hat y&=\begin{bmatrix}b\\w+b\\2w+b\end{bmatrix}\\[4pt]&=w\begin{bmatrix}0\\1\\2\end{bmatrix}+b\begin{bmatrix}1\\1\\1\end{bmatrix}.\end{aligned}`} displayMode />

      <p>I can move in two directions. Changing the slope moves me along the first vector. Changing the intercept moves me along the second. All the points I can reach form a plane (the <strong>column space</strong> of <LaTeX math={String.raw`X`} />).</p>

      <LaTeX math={String.raw`X=\begin{bmatrix}0&1\\1&1\\2&1\end{bmatrix},\quad \beta=\begin{bmatrix}w\\b\end{bmatrix},\quad \hat y=X\beta.`} displayMode />

      <p>Could I ever reach the actual observations <LaTeX math={String.raw`y=(0.6,3,1.4)^\top`} />? Every straight line here has a middle prediction exactly halfway between the other two. My middle shot would have to be at 1 meter. It’s at 3. So <LaTeX math={String.raw`y`} /> sits off the plane.</p>

      <p>The dashed segment in the second plot joins my predictions to <LaTeX math={String.raw`y`} />. Its three components are the three vertical gaps in the first plot. Its squared length is exactly the quantity I’ve been minimizing.</p>

      <LaTeX math={String.raw`\|y-X\beta\|^2=\sum_i r_i^2.`} displayMode />

      <p>The shortest route from <LaTeX math={String.raw`y`} /> to the plane meets it at a right angle. That’s the <strong>orthogonal projection</strong>. And we’ve already checked the right angle twice.</p>

      <LaTeX math={String.raw`X^\top r=\begin{bmatrix}\sum_i x_i r_i\\\sum_i r_i\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}.`} displayMode />

      <p>Each row takes the dot product of the residual with one direction I can move in. Those are the same two sums we got by differentiating.</p>

      <figure><video
            className="block w-full rounded-lg border border-slate-700/60"
            controls
            muted
            playsInline
            preload="none"
            poster={`${basePath}/videos/least-squares-projection.jpg`}
          >
            <source src={`${basePath}/videos/least-squares-projection.mp4`} type="video/mp4" />
          </video><figcaption className="mt-2 text-sm">Watch the three predictions become a single point in three dimensions.</figcaption></figure>

      <h2>What if I also record how far I was from the wall?</h2>

      <p>I can add a column for distance to <LaTeX math={String.raw`X`} />. For <LaTeX math={String.raw`n`} /> shots with <LaTeX math={String.raw`d`} /> features each, adding a column of ones for the intercept gives me an <LaTeX math={String.raw`n\times(d+1)`} /> matrix. The same argument gives the <strong>normal equations</strong>.</p>

      <LaTeX math={String.raw`\begin{aligned}X^\top(y-X\hat\beta)&=0\\X^\top X\hat\beta&=X^\top y.\end{aligned}`} displayMode />

      <p>If the columns are linearly independent, I can solve for the coefficients directly.</p>

      <LaTeX math={String.raw`\hat\beta=(X^\top X)^{-1}X^\top y.`} displayMode />

      <p>There’s a problem with my new feature, though. Remember where I took all three shots? Say I was 6 meters from the wall every time. My new column is just six times the column of ones.</p>

      <LaTeX math={String.raw`\hat y_i=wx_i+6a+b.`} displayMode />

      <p>If I add 1 to <LaTeX math={String.raw`a`} /> and subtract 6 from <LaTeX math={String.raw`b`} />, every prediction stays the same. I could keep doing this all afternoon. The data can tell me what <LaTeX math={String.raw`6a+b`} /> should be, but they can’t tell me how much came from distance. I’d have to move.</p>

      <p>That’s why the inverse above needs a condition. Even when the coefficients aren’t unique, the closest point on the plane still is. To see why, take any other coefficients <LaTeX math={String.raw`\hat\beta+h`} />. The residual at the best fit is perpendicular to <LaTeX math={String.raw`Xh`} />, so by Pythagoras,</p>

      <LaTeX math={String.raw`\|y-X(\hat\beta+h)\|^2=\|r\|^2+\|Xh\|^2.`} displayMode />

      <p>This also settles the question of whether we found a minimum. No change can make the second term negative. A change that leaves the predictions alone makes it zero.</p>

      <h2>Why square the errors in the first place?</h2>

      <p>My friend still thinks it’s unfair that one terrible shot gets so much say. Fair enough. So far I’ve shown what happens once I decide to square the errors. I haven’t given him a reason to agree to it.</p>

      <p>Suppose I take the same shot a hundred times with one person shouting. I’d expect the ball to land in slightly different places. Say the horizontal positions cluster around some average and fall off on either side like a bell curve.</p>

      <p>I’ll model that scatter with a Gaussian. For now I’ll assume the shots are independent given the inputs and that the spread is the same whether zero, one or two people are shouting.</p>

      <LaTeX math={String.raw`Y_i=wx_i+b+\varepsilon_i,\qquad \varepsilon_i\sim\mathcal N(0,\sigma^2).`} displayMode />

      <p>The noise <LaTeX math={String.raw`\varepsilon_i`} /> is the random deviation from the true conditional mean in this model. The residual <LaTeX math={String.raw`r_i`} /> is what I calculate after fitting a line to the shots I saw. I can calculate how far the second shot landed from my fitted line. I’d need to know the true average for one person shouting to say how far it landed from that.</p>

      <p>For the middle shot, compare two guesses for the mean, 1 meter and 2 meters. Take <LaTeX math={String.raw`\sigma=1`} /> meter. How much more support does the observation at 3 give the second guess?</p>

      <LaTeX math={String.raw`\frac{p(3\mid\mu=2)}{p(3\mid\mu=1)}=\frac{e^{-(3-2)^2/2}}{e^{-(3-1)^2/2}}=e^{3/2}\approx4.48.`} displayMode />

      <p>These are densities. The probability of landing at exactly 3.000… meters is zero under either continuous model. You can think of comparing how often the ball would land in the same tiny strip around 3 meters under each guess.</p>

      <p>Now keep all three observed positions fixed and vary the line. The joint density, viewed as a function of the parameters, is the <strong>likelihood</strong>. Independence lets me multiply the individual densities.</p>

      <LaTeX math={String.raw`\mathcal L(w,b)=\prod_{i=1}^n\frac{1}{\sqrt{2\pi\sigma^2}}\exp\left(-\frac{(y_i-wx_i-b)^2}{2\sigma^2}\right).`} displayMode />

      <p>Taking logs preserves the ordering of the lines and turns that product into a sum.</p>

      <LaTeX math={String.raw`\log\mathcal L=-\frac n2\log(2\pi\sigma^2)-\frac{1}{2\sigma^2}\sum_i r_i^2.`} displayMode />

      <p>For any fixed <LaTeX math={String.raw`\sigma>0`} />, the first term is the same for every line. Each extra unit of squared error knocks <LaTeX math={String.raw`1/(2\sigma^2)`} /> off the log-likelihood. So the line with the highest likelihood is the least squares line.</p>

      <h2>My friend gets his two shots back</h2>

      <p>What if we think the occasional wild shot is more common than our Gaussian model allows? Try a distribution with heavier tails, say a Laplace distribution with a fixed scale <LaTeX math={String.raw`s>0`} />. Keep the same independence assumption.</p>

      <LaTeX math={String.raw`p(y_i\mid x_i)=\frac1{2s}\exp\left(-\frac{|y_i-wx_i-b|}{s}\right).`} displayMode />

      <p>Take the log again and the quantity to minimize becomes <LaTeX math={String.raw`\sum_i |r_i|`} />. We’re back to adding distances.</p>

      <p>Here’s the part I like. For any line through these three input positions, the residuals satisfy</p>

      <LaTeX math={String.raw`r_1-2r_2+r_3=0.6-2(3)+1.4=-4.`} displayMode />

      <p>The line cancels out. So</p>

      <LaTeX math={String.raw`4\le |r_1|+2|r_2|+|r_3|\le 2\sum_i |r_i|.`} displayMode />

      <p>No line can get the total absolute error below 2 meters. The first line we drew, the one that missed the middle shot by 2 meters and got the other two exactly right, already achieves that bound.</p>

      <p>So my friend can keep his line. He doesn’t even have to throw out the second shot.</p>

      <p>As for whether shouting makes me miss, three made-up shots won’t settle that. I’d need repeated shots in a randomized order. I suspect finding volunteers to shout at me will be the easy part.</p>

      <p className="mt-12 border-t border-slate-700 pt-5 text-sm">I wrote this note after a lecture and an exam question in CS376 (Machine Learning) at KAIST, taught by <a href="https://sites.google.com/view/npark/home?authuser=0">Professor Noseong Park</a>.</p>
      <Link href="/blog">Back to Writing</Link>
    </article>
  );
};

export default LinearRegression;
