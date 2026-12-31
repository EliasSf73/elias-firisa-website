import Link from "next/link";
import { LaTeX } from "@/components/LaTeX";
import { Odds, CrossEntropy, Curvature, Separation, Training } from "./Figures";
import "./article.css";

const base = process.env.NODE_ENV === "production" ? "/elias-firisa-website" : "";
const pdf = "https://drive.google.com/file/d/17XLpaCoJnM7YIRM1XZyRICEtkbfyicD9/view?usp=sharing";

export const metadata = {
  title: "Why Log-Odds in the First Place? | Elias Firisa",
  description: "From Bernoulli likelihood to the geometry of logistic regression."
};

function Notes() {
  return <figure className="notes">
    <a href={pdf} target="_blank" rel="noopener noreferrer">
      <img width="1052" height="976" loading="lazy" src={base + "/images/logistic-gradient.webp"}
        alt="Handwritten chain rule derivation of the binary cross-entropy gradient. Open the full PDF." />
    </a>
    <figcaption><a href={pdf} target="_blank" rel="noopener noreferrer">My slightly messy handwritten derivations, if you're interested.</a></figcaption>
  </figure>;
}

export default function LogisticRegression() {
  return <article className="reading-article logit">
    <h1>Why Log-Odds in the First Place?</h1>
    <p className="subtitle"><em>From Bernoulli likelihood to the geometry of logistic regression.</em></p>
    <p className="date">December 31, 2026</p>
    <p>This note assumes basic linear algebra, probability and multivariable calculus. Familiarity with maximum likelihood estimation would also be helpful.</p>
    <Notes />
    <h2>1. Introduction</h2>
    <p>In my <Link href="/blog/posts/slug">previous note on linear regression</Link>, we tried to predict my friend's exam scores based on how much time he spent studying, how many practice problems he solved, his lecture attendance and how much sleep he got the night before each exam.</p>
    <p>Now suppose he tells me he doesn't particularly care what score he gets as long as he passes.</p>
    <p>Fair enough.</p>
    <p>Can we predict the probability that he'll pass?</p>
    <p>Let's bring back our dataset from the previous note. Assuming that the passing score is 60, we can assign a binary label to each observation.</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Course</th><th scope="col">Study hours</th><th scope="col">Practice problems</th><th scope="col">Attendance (%)</th><th scope="col">Sleep (hours)</th><th scope="col">Score (%)</th><th scope="col">Passed</th></tr></thead><tbody>
      <tr><td>Calculus</td><td>2</td><td>5</td><td>60</td><td>5</td><td>42</td><td>0</td></tr>
      <tr><td>Physics</td><td>4</td><td>12</td><td>75</td><td>6</td><td>58</td><td>0</td></tr>
      <tr><td>Probability</td><td>3</td><td>15</td><td>90</td><td>7</td><td>72</td><td>1</td></tr>
      <tr><td>Linear Algebra</td><td>7</td><td>25</td><td>85</td><td>8</td><td>85</td><td>1</td></tr>
      <tr><td>Machine Learning</td><td>8</td><td>30</td><td>95</td><td>7</td><td>91</td><td>1</td></tr>
      <tr><td>Statistics</td><td>6</td><td>20</td><td>80</td><td>4</td><td>55</td><td>0</td></tr>
    </tbody></table></div>
    <p>Let <LaTeX math={String.raw`S`} /> represent the exam score and <LaTeX math={String.raw`Y`} /> represent the outcome.</p>
    <LaTeX displayMode math={String.raw`Y=\begin{cases}1,&S\geq60\\0,&S<60\end{cases}`} />
    <p>Our feature vectors remain unchanged.</p>
    <LaTeX displayMode math={String.raw`x^{(i)}\in\mathbb R^d`} />
    <p>However, our target now takes only two possible values.</p>
    <LaTeX displayMode math={String.raw`y^{(i)}\in\{0,1\}`} />
    <p>We are interested in estimating the conditional probability</p>
    <LaTeX displayMode math={String.raw`P(Y=1\mid X=x).`} />
    <p>Before introducing logistic regression, there is a question we should probably address.</p>
    <h3>Couldn't we just use our linear regression model?</h3>
    <p>Recall that in the previous note, we assumed that the exam scores were generated according to</p>
    <LaTeX displayMode math={String.raw`S=w^\top x+b+\varepsilon`} />
    <p>where</p>
    <LaTeX displayMode math={String.raw`\varepsilon\sim\mathcal N(0,\sigma^2).`} />
    <p>Under this assumption,</p>
    <LaTeX displayMode math={String.raw`S\mid X=x\sim\mathcal N(w^\top x+b,\sigma^2).`} />
    <p>Since we know the passing score, we can calculate the probability of passing directly.</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}
P(Y=1\mid X=x)&=P(S\geq60\mid X=x)\\
&=P\left(\varepsilon\geq60-w^\top x-b\right)\\
&=P\left(\frac{\varepsilon}{\sigma}\geq\frac{60-w^\top x-b}{\sigma}\right)\\
&=1-\Phi\left(\frac{60-w^\top x-b}{\sigma}\right)\\
&=\Phi\left(\frac{w^\top x+b-60}{\sigma}\right),
\end{aligned}`} />
    <p>where <LaTeX math={String.raw`\Phi`} /> is the cumulative distribution function of a standard normal distribution.</p>
    <p>So yes, we can.</p>
    <p>In fact, the resulting expression has the form of what is known as <strong>probit regression</strong>.</p>
    <p>Of course, exam scores are bounded between 0 and 100, so our Gaussian assumption is an approximation.</p>
    <p>Now suppose I don't have access to his actual scores. All I know is whether he passed or failed each exam.</p>
    <p>Can I model the probability of passing directly without making assumptions about the distribution of his exam scores?</p>
    <h2>2. Why log-odds?</h2>
    <p>Let</p>
    <LaTeX displayMode math={String.raw`p=P(Y=1\mid X=x).`} />
    <p>A straightforward approach would be to assume that the probability itself is a linear function of the features.</p>
    <LaTeX displayMode math={String.raw`p=w^\top x+b.`} />
    <p>The problem is that</p>
    <LaTeX displayMode math={String.raw`w^\top x+b\in\mathbb R`} />
    <p>whereas</p>
    <LaTeX displayMode math={String.raw`p\in[0,1].`} />
    <p>We could clip the predictions to lie between 0 and 1. Alternatively, we could find a transformation of <LaTeX math={String.raw`p`} /> that allows us to model it as a linear function over the entire real line.</p>
    <p>Suppose I tell you that my friend has an 80% chance of passing an exam.</p>
    <p>Equivalently, I could tell you that he is four times as likely to pass as he is to fail.</p>
    <LaTeX displayMode math={String.raw`\frac{P(Y=1\mid X=x)}{P(Y=0\mid X=x)}=\frac{0.8}{0.2}=4.`} />
    <p>This ratio is called the <strong>odds</strong>.</p>
    <LaTeX displayMode math={String.raw`\operatorname{Odds}(p)=\frac{p}{1-p}.`} />
    <p>For <LaTeX math={String.raw`0<p<1`} />,</p>
    <LaTeX displayMode math={String.raw`0<\frac{p}{1-p}<\infty.`} />
    <p>We've removed the upper bound, but the quantity is still restricted to positive values.</p>
    <p>Taking the natural logarithm gives us</p>
    <LaTeX displayMode math={String.raw`\operatorname{logit}(p)=\log\left(\frac{p}{1-p}\right).`} />
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Probability</th><th scope="col">Odds</th><th scope="col">Log-odds</th></tr></thead><tbody>
      <tr><td>0.01</td><td>1/99</td><td>−4.595</td></tr>
      <tr><td>0.10</td><td>1/9</td><td>−2.197</td></tr>
      <tr><td>0.20</td><td>1/4</td><td>−1.386</td></tr>
      <tr><td>0.50</td><td>1</td><td>0</td></tr>
      <tr><td>0.80</td><td>4</td><td>1.386</td></tr>
      <tr><td>0.90</td><td>9</td><td>2.197</td></tr>
      <tr><td>0.99</td><td>99</td><td>4.595</td></tr>
    </tbody></table></div>
    <p>Notice that</p>
    <LaTeX displayMode math={String.raw`\lim_{p\to0^+}\log\frac{p}{1-p}=-\infty`} />
    <p>and</p>
    <LaTeX displayMode math={String.raw`\lim_{p\to1^-}\log\frac{p}{1-p}=+\infty.`} />
    <p>The log-odds can take any real value.</p>
    <p>Logistic regression assumes that the log-odds are a linear function of the input features.</p>
    <LaTeX displayMode math={String.raw`\boxed{\log\frac{p}{1-p}=w^\top x+b}`} />
    <p>Let <LaTeX math={String.raw`z=w^\top x+b`} />. Solving for <LaTeX math={String.raw`p`} />,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}
\log\frac{p}{1-p}&=z\\
\frac{p}{1-p}&=e^z\\
p&=e^z(1-p)\\
p(1+e^z)&=e^z\\
p&=\frac{e^z}{1+e^z}.
\end{aligned}`} />
    <p>Therefore,</p>
    <LaTeX displayMode math={String.raw`\boxed{p=\frac{1}{1+e^{-z}}}`} />
    <p>This is the familiar sigmoid function.</p>
    <LaTeX displayMode math={String.raw`\sigma(z)=\frac{1}{1+e^{-z}}.`} />
    <p>Our model becomes</p>
    <LaTeX displayMode math={String.raw`P(Y=1\mid X=x;w,b)=\sigma(w^\top x+b).`} />
    <Odds />
    <p>There are, however, infinitely many functions that map the real line to the interval <LaTeX math={String.raw`(0,1)`} />. We've already encountered one of them, the standard Gaussian CDF.</p>
    <p>So why choose the sigmoid?</p>
    <p>The range argument alone doesn't explain our choice. We'll revisit this question when we discuss the Bernoulli distribution.</p>
    <h3>How do we interpret the coefficients?</h3>
    <p>Suppose the coefficient corresponding to study hours is <LaTeX math={String.raw`w_1=0.5`} />.</p>
    <p>What does this tell us?</p>
    <p>In linear regression, if the corresponding coefficient were 3.5, an additional hour of studying would be associated with a predicted increase of 3.5 percentage points in the exam score, holding the other features constant.</p>
    <p>Does <LaTeX math={String.raw`w_1=0.5`} /> in logistic regression mean that studying an additional hour increases the probability of passing by 50%?</p>
    <p>Let's see.</p>
    <LaTeX displayMode math={String.raw`\log\frac{p_{\text{new}}}{1-p_{\text{new}}}=\log\frac{p_{\text{old}}}{1-p_{\text{old}}}+0.5.`} />
    <p>Exponentiating both sides,</p>
    <LaTeX displayMode math={String.raw`\frac{p_{\text{new}}}{1-p_{\text{new}}}=e^{0.5}\frac{p_{\text{old}}}{1-p_{\text{old}}}.`} />
    <p>Since <LaTeX math={String.raw`e^{0.5}\approx1.65`} />, the predicted odds increase by approximately 65%.</p>
    <p>The corresponding change in probability depends on the initial probability.</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Initial probability</th><th scope="col">After an additional hour</th><th scope="col">Change</th></tr></thead><tbody>
      <tr><td>0.10</td><td>0.155</td><td>+0.055</td></tr>
      <tr><td>0.50</td><td>0.622</td><td>+0.122</td></tr>
      <tr><td>0.90</td><td>0.937</td><td>+0.037</td></tr>
    </tbody></table></div>
    <p>We can also see this by differentiating with respect to the input feature.</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\frac{\partial p}{\partial x_j}&=\sigma'(w^\top x+b)w_j\\&=w_jp(1-p).\end{aligned}`} />
    <p>The magnitude of the derivative is largest at <LaTeX math={String.raw`p=0.5`} /> and approaches zero as <LaTeX math={String.raw`p`} /> approaches either extreme.</p>
    <h2>3. The Bernoulli distribution and maximum likelihood estimation</h2>
    <p>Since our target takes only two possible values, we can model it using a Bernoulli distribution.</p>
    <LaTeX displayMode math={String.raw`Y^{(i)}\mid x^{(i)}\sim\operatorname{Bernoulli}(p_i)`} />
    <p>where</p>
    <LaTeX displayMode math={String.raw`p_i=\sigma(w^\top x^{(i)}+b).`} />
    <p>The conditional probability mass function is</p>
    <LaTeX displayMode math={String.raw`P(Y^{(i)}=y^{(i)}\mid x^{(i)})=\begin{cases}p_i,&y^{(i)}=1\\1-p_i,&y^{(i)}=0.\end{cases}`} />
    <p>We can express both cases in a single equation.</p>
    <LaTeX displayMode math={String.raw`\boxed{P(Y^{(i)}=y^{(i)}\mid x^{(i)})=p_i^{y^{(i)}}(1-p_i)^{1-y^{(i)}}}`} />
    <p>The conditional expectation is</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\mathbb E[Y_i\mid x_i]&=0(1-p_i)+1(p_i)\\&=p_i.\end{aligned}`} />
    <p>Similarly,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\operatorname{Var}(Y_i\mid x_i)&=\mathbb E[Y_i^2\mid x_i]-\mathbb E[Y_i\mid x_i]^2\\&=p_i-p_i^2\\&=p_i(1-p_i).\end{aligned}`} />
    <p>Notice that the conditional variance depends on the conditional mean. We'll encounter this expression again when we compute the Hessian.</p>
    <h3>Probability and likelihood</h3>
    <p>Suppose two models give us the following predictions for the first three exams.</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Course</th><th scope="col">Exam</th><th scope="col">Actual outcome</th><th scope="col">Model A</th><th scope="col">Model B</th></tr></thead><tbody>
      <tr><td>Calculus</td><td>1</td><td>Fail</td><td>0.10</td><td>0.40</td></tr>
      <tr><td>Physics</td><td>2</td><td>Fail</td><td>0.20</td><td>0.45</td></tr>
      <tr><td>Probability</td><td>3</td><td>Pass</td><td>0.90</td><td>0.55</td></tr>
    </tbody></table></div>
    <p>Both models classify all three exams correctly if we use a threshold of 0.5.</p>
    <p>How do we decide which model gives a better account of the observed outcomes?</p>
    <p>Assuming conditional independence, Model A assigns the following probability to the observed sequence.</p>
    <LaTeX displayMode math={String.raw`(1-0.1)(1-0.2)(0.9)=0.648.`} />
    <p>For Model B,</p>
    <LaTeX displayMode math={String.raw`(1-0.4)(1-0.45)(0.55)=0.1815.`} />
    <p>Although both models have the same classification accuracy, the first model assigns a higher probability to the observed sequence.</p>
    <p>This is essentially what we compare in maximum likelihood estimation.</p>
    <p>When computing a probability, we fix the parameters and consider the possible outcomes. When computing a likelihood, we fix the observed outcomes and consider different parameter values.</p>
    <p>The mathematical expression is the same. What we treat as variable changes.</p>
    <h3>Deriving binary cross-entropy</h3>
    <p>Assuming that the exam outcomes are conditionally independent given the inputs and model parameters, the likelihood of the entire dataset is</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\mathcal L(w,b)&=\prod_{i=1}^{n}P(y_i\mid x_i;w,b)\\&=\prod_{i=1}^{n}p_i^{y_i}(1-p_i)^{1-y_i}.\end{aligned}`} />
    <p>Taking the logarithm,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\ell(w,b)&=\log\mathcal L(w,b)\\&=\sum_{i=1}^{n}\log\left(p_i^{y_i}(1-p_i)^{1-y_i}\right)\\&=\sum_{i=1}^{n}\left[y_i\log p_i+(1-y_i)\log(1-p_i)\right].\end{aligned}`} />
    <p>Since the logarithm is strictly increasing, maximizing the likelihood is equivalent to maximizing the log-likelihood.</p>
    <p>Multiplying by <LaTeX math={String.raw`-1`} /> and dividing by <LaTeX math={String.raw`n`} />, we get</p>
    <LaTeX displayMode math={String.raw`\boxed{J(w,b)=-\frac1n\sum_{i=1}^{n}\left[y_i\log p_i+(1-y_i)\log(1-p_i)\right]}`} />
    <p>This is the <strong>binary cross-entropy loss (BCE)</strong>.</p>
    <p>For a single observation,</p>
    <LaTeX displayMode math={String.raw`L(y,p)=\begin{cases}-\log p,&y=1\\-\log(1-p),&y=0.\end{cases}`} />
    <p>Suppose my friend passes an exam.</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Predicted probability of passing</th><th scope="col">Loss</th></tr></thead><tbody>
      <tr><td>0.99</td><td>0.010</td></tr>
      <tr><td>0.90</td><td>0.105</td></tr>
      <tr><td>0.50</td><td>0.693</td></tr>
      <tr><td>0.10</td><td>2.303</td></tr>
      <tr><td>0.01</td><td>4.605</td></tr>
      <tr><td>0.001</td><td>6.908</td></tr>
    </tbody></table></div>
    <p>There is a considerable difference between predicting that my friend will probably fail and being almost certain that he will fail.</p>
    <p>The loss reflects this difference.</p>
    <CrossEntropy />
    <h2>4. Another way to arrive at the log-odds</h2>
    <p>Earlier, we introduced the log-odds as a transformation that maps probabilities to the real line.</p>
    <p>Let's see what happens if we start directly from the Bernoulli distribution.</p>
    <LaTeX displayMode math={String.raw`P(Y=y;p)=p^y(1-p)^{1-y}.`} />
    <p>Rewriting the probability mass function in exponential form,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}
P(Y=y;p)&=\exp\left(y\log p+(1-y)\log(1-p)\right)\\
&=\exp\left(y\log p-y\log(1-p)+\log(1-p)\right)\\
&=\exp\left(y\log\frac{p}{1-p}+\log(1-p)\right).
\end{aligned}`} />
    <p>Define</p>
    <LaTeX displayMode math={String.raw`\eta=\log\frac{p}{1-p}.`} />
    <p>Since</p>
    <LaTeX displayMode math={String.raw`p=\frac{e^\eta}{1+e^\eta},`} />
    <p>we have</p>
    <LaTeX displayMode math={String.raw`1-p=\frac1{1+e^\eta}.`} />
    <p>Substituting,</p>
    <LaTeX displayMode math={String.raw`P(Y=y;\eta)=\exp\left(y\eta-\log(1+e^\eta)\right).`} />
    <p>Compare this with the general form of a one-parameter exponential family.</p>
    <LaTeX displayMode math={String.raw`P(Y=y;\eta)=h(y)\exp\left(\eta T(y)-A(\eta)\right).`} />
    <p>For the Bernoulli distribution,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}
h(y)&=1\\
T(y)&=y\\
\eta&=\log\frac{p}{1-p}\\
A(\eta)&=\log(1+e^\eta).
\end{aligned}`} />
    <p>The log-odds appear as the <strong>natural parameter</strong> of the Bernoulli distribution.</p>
    <p>In a generalized linear model, choosing the natural parameter to be a linear function of the features gives us the canonical link.</p>
    <p>For the Bernoulli distribution,</p>
    <LaTeX displayMode math={String.raw`\eta=w^\top x+b.`} />
    <p>We arrive at logistic regression again.</p>
    <h3>Where does the log-partition function come from?</h3>
    <p>The term <LaTeX math={String.raw`A(\eta)`} /> ensures that the probabilities sum to one.</p>
    <p>For the Bernoulli distribution,</p>
    <LaTeX displayMode math={String.raw`\sum_{y\in\{0,1\}}\exp(y\eta-A(\eta))=1.`} />
    <p>Therefore,</p>
    <LaTeX displayMode math={String.raw`e^{-A(\eta)}(1+e^\eta)=1`} />
    <p>and</p>
    <LaTeX displayMode math={String.raw`A(\eta)=\log(1+e^\eta).`} />
    <p>Differentiating once,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}A'(\eta)&=\frac{e^\eta}{1+e^\eta}\\&=p\\&=\mathbb E[Y].\end{aligned}`} />
    <p>Differentiating again,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}A''(\eta)&=\frac{e^\eta}{(1+e^\eta)^2}\\&=p(1-p)\\&=\operatorname{Var}(Y).\end{aligned}`} />
    <p>Is this a coincidence?</p>
    <p>For a discrete exponential family with fixed support,</p>
    <LaTeX displayMode math={String.raw`A(\eta)=\log\sum_y h(y)e^{\eta T(y)}.`} />
    <p>Assuming we can differentiate under the summation,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}
A'(\eta)&=\frac{\sum_y T(y)h(y)e^{\eta T(y)}}{\sum_y h(y)e^{\eta T(y)}}\\
&=\sum_y T(y)\frac{h(y)e^{\eta T(y)}}{\sum_{y'}h(y')e^{\eta T(y')}}\\
&=\sum_y T(y)P(Y=y;\eta)\\
&=\mathbb E_\eta[T(Y)].
\end{aligned}`} />
    <p>Similarly,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}A''(\eta)&=\mathbb E_\eta[T(Y)^2]-\mathbb E_\eta[T(Y)]^2\\&=\operatorname{Var}_\eta(T(Y)).\end{aligned}`} />
    <p>For the Bernoulli distribution, the sufficient statistic is simply <LaTeX math={String.raw`Y`} />.</p>
    <p>We'll see how these two derivatives relate to the gradient and Hessian of our loss function.</p>
    <h2>5. Computing the gradient</h2>
    <p>As we did in linear regression, let's incorporate the intercept into the weight vector.</p>
    <LaTeX displayMode math={String.raw`\tilde x=\begin{bmatrix}x\\1\end{bmatrix},\qquad\tilde w=\begin{bmatrix}w\\b\end{bmatrix}.`} />
    <p>I'll drop the tildes from this point onward and use <LaTeX math={String.raw`d`} /> to denote the total number of parameters, including the intercept.</p>
    <p>For a single observation,</p>
    <LaTeX displayMode math={String.raw`z=w^\top x,\qquad p=\sigma(z).`} />
    <p>The loss is</p>
    <LaTeX displayMode math={String.raw`L(w)=-y\log p-(1-y)\log(1-p).`} />
    <p>Using the chain rule,</p>
    <LaTeX displayMode math={String.raw`\nabla_wL=\frac{\partial L}{\partial p}\frac{\partial p}{\partial z}\nabla_wz.`} />
    <p>Computing each term separately,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\frac{\partial L}{\partial p}&=-\frac yp+\frac{1-y}{1-p}\\&=\frac{p-y}{p(1-p)}.\end{aligned}`} />
    <p>The derivative of the sigmoid function is</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\frac{\partial p}{\partial z}&=\frac{e^{-z}}{(1+e^{-z})^2}\\&=p(1-p).\end{aligned}`} />
    <p>Finally,</p>
    <LaTeX displayMode math={String.raw`\nabla_w z=x.`} />
    <p>Substituting,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\nabla_wL&=\frac{p-y}{p(1-p)}p(1-p)x\\&=(p-y)x.\end{aligned}`} />
    <p>Therefore,</p>
    <LaTeX displayMode math={String.raw`\boxed{\nabla_wL=(p-y)x}`} />
    <p>Notice how the derivative of the sigmoid cancels out.</p>
    <p>We could have obtained the same result directly from the exponential family formulation.</p>
    <LaTeX displayMode math={String.raw`L(z)=A(z)-yz`} />
    <p>so</p>
    <LaTeX displayMode math={String.raw`\frac{\partial L}{\partial z}=A'(z)-y=p-y.`} />
    <p>For the entire dataset,</p>
    <LaTeX displayMode math={String.raw`\nabla_wJ(w)=\frac1n\sum_{i=1}^{n}(p_i-y_i)x_i.`} />
    <p>In matrix form,</p>
    <LaTeX displayMode math={String.raw`\boxed{\nabla_wJ(w)=\frac1nX^\top(p-y)}`} />
    <p>Let's check the dimensions.</p>
    <LaTeX displayMode math={String.raw`\underbrace{X^\top}_{d\times n}\underbrace{(p-y)}_{n\times1}=\underbrace{\nabla_wJ}_{d\times1}.`} />
    <p>The gradient has the same dimensions as the parameter vector, as expected.</p>
    <h3>What does a gradient update actually do?</h3>
    <p>Consider the third exam in our dataset, Probability. My friend scored 72 and passed.</p>
    <p>Suppose our model assigned him only a 10% chance of passing.</p>
    <p>Then</p>
    <LaTeX displayMode math={String.raw`p-y=0.1-1=-0.9.`} />
    <p>A gradient descent update using this observation gives us</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}w_{\text{new}}&=w-\alpha(p-y)x\\&=w+0.9\alpha x.\end{aligned}`} />
    <p>What happens to the logit of this particular observation?</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}z_{\text{new}}&=w_{\text{new}}^\top x\\&=(w+0.9\alpha x)^\top x\\&=w^\top x+0.9\alpha x^\top x\\&=z+0.9\alpha\|x\|^2.\end{aligned}`} />
    <p>For a positive learning rate, the logit increases. Since the sigmoid is strictly increasing, the predicted probability of passing also increases.</p>
    <p>What about the other exams?</p>
    <p>For another observation <LaTeX math={String.raw`x_j`} />, an update using observation <LaTeX math={String.raw`x_i`} /> changes its logit according to</p>
    <LaTeX displayMode math={String.raw`\boxed{z_{j,\text{new}}=z_j-\alpha(p_i-y_i)x_i^\top x_j}`} />
    <p>The effect of training on one observation depends on its inner product with the other observation.</p>
    <p>In particular, if the two feature vectors are orthogonal, this update has no effect on the other observation's logit.</p>
    <h2>6. The Hessian and convexity</h2>
    <p>For a single observation, we obtained</p>
    <LaTeX displayMode math={String.raw`\nabla_wL=(p-y)x.`} />
    <p>Differentiating with respect to the weights,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}\nabla_w^2L&=x(\nabla_wp)^\top\\&=x\left(p(1-p)x\right)^\top\\&=p(1-p)xx^\top.\end{aligned}`} />
    <p>Notice that we have an outer product here.</p>
    <LaTeX displayMode math={String.raw`\underbrace{x}_{d\times1}\underbrace{x^\top}_{1\times d}=\underbrace{xx^\top}_{d\times d}.`} />
    <p>For the entire dataset,</p>
    <LaTeX displayMode math={String.raw`H=\nabla_w^2J(w)=\frac1n\sum_{i=1}^{n}p_i(1-p_i)x_ix_i^\top.`} />
    <p>Define the diagonal matrix</p>
    <LaTeX displayMode math={String.raw`D=\begin{bmatrix}p_1(1-p_1)&0&\cdots&0\\0&p_2(1-p_2)&\cdots&0\\\vdots&\vdots&\ddots&\vdots\\0&0&\cdots&p_n(1-p_n)\end{bmatrix}.`} />
    <p>We can now write the Hessian as</p>
    <LaTeX displayMode math={String.raw`\boxed{H=\frac1nX^\top DX}`} />
    <p>Checking the dimensions,</p>
    <LaTeX displayMode math={String.raw`\underbrace{X^\top}_{d\times n}\underbrace{D}_{n\times n}\underbrace{X}_{n\times d}=\underbrace{H}_{d\times d}.`} />
    <p>Compare this with the Hessian of linear regression under the half mean squared error loss.</p>
    <LaTeX displayMode math={String.raw`H_{\text{linear}}=\frac1nX^\top X.`} />
    <p>The difference is the matrix <LaTeX math={String.raw`D`} />.</p>
    <p>Each diagonal entry of <LaTeX math={String.raw`D`} /> is the conditional variance of the corresponding Bernoulli random variable.</p>
    <LaTeX displayMode math={String.raw`D_{ii}=p_i(1-p_i)=\operatorname{Var}(Y_i\mid x_i).`} />
    <p>This explains why the Hessian of logistic regression depends on the current model parameters, whereas the Hessian of ordinary least squares remains constant.</p>
    <h3>Which observations contribute the most curvature?</h3>
    <p>Consider the following values.</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col"><LaTeX math={String.raw`p_i`} /></th><th scope="col"><LaTeX math={String.raw`p_i(1-p_i)`} /></th></tr></thead><tbody>
      <tr><td>0.01</td><td>0.0099</td></tr>
      <tr><td>0.10</td><td>0.0900</td></tr>
      <tr><td>0.30</td><td>0.2100</td></tr>
      <tr><td>0.50</td><td>0.2500</td></tr>
      <tr><td>0.70</td><td>0.2100</td></tr>
      <tr><td>0.90</td><td>0.0900</td></tr>
      <tr><td>0.99</td><td>0.0099</td></tr>
    </tbody></table></div>
    <p>For a fixed feature vector, the contribution to the Hessian is largest when the model predicts a probability of 0.5.</p>
    <p>There is an interesting distinction here between the gradient and the curvature.</p>
    <p>Suppose my friend passes an exam, but the model predicts <LaTeX math={String.raw`p=0.001`} />.</p>
    <p>Then</p>
    <LaTeX displayMode math={String.raw`\frac{\partial L}{\partial z}=p-y=-0.999`} />
    <p>while</p>
    <LaTeX displayMode math={String.raw`\frac{\partial^2L}{\partial z^2}=p(1-p)=0.000999.`} />
    <p>The loss has a large slope in magnitude but very little curvature.</p>
    <p>These are two different properties of the loss function.</p>
    <h3>Is the loss convex?</h3>
    <p>To establish convexity, we need to show that the Hessian is positive semidefinite.</p>
    <p>For every <LaTeX math={String.raw`v\in\mathbb R^d`} />,</p>
    <LaTeX displayMode math={String.raw`v^\top Hv\geq0.`} />
    <p>Substituting,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}v^\top Hv&=\frac1n v^\top X^\top DXv\\&=\frac1n(Xv)^\top D(Xv)\\&=\frac1n\sum_{i=1}^{n}p_i(1-p_i)(x_i^\top v)^2.\end{aligned}`} />
    <p>Since</p>
    <LaTeX displayMode math={String.raw`p_i(1-p_i)\geq0`} />
    <p>and</p>
    <LaTeX displayMode math={String.raw`(x_i^\top v)^2\geq0,`} />
    <p>we conclude that</p>
    <LaTeX displayMode math={String.raw`\boxed{H\succeq0}.`} />
    <p>The logistic regression objective is therefore convex with respect to the weights.</p>
    <h3>What does <LaTeX math={String.raw`v^\top Hv`} /> actually represent?</h3>
    <p>It's fairly straightforward to use this expression to check whether a matrix is positive semidefinite. What I found less obvious was its geometric interpretation.</p>
    <p>Suppose we're currently at a parameter vector <LaTeX math={String.raw`w`} />, and we decide to move along some direction <LaTeX math={String.raw`v`} />.</p>
    <p>Define a single-variable function</p>
    <LaTeX displayMode math={String.raw`g(t)=J(w+tv).`} />
    <p>Differentiating with respect to <LaTeX math={String.raw`t`} />,</p>
    <LaTeX displayMode math={String.raw`g'(t)=\nabla J(w+tv)^\top v.`} />
    <p>Differentiating again,</p>
    <LaTeX displayMode math={String.raw`g''(t)=v^\top H(w+tv)v.`} />
    <p>At <LaTeX math={String.raw`t=0`} />,</p>
    <LaTeX displayMode math={String.raw`\boxed{g''(0)=v^\top H(w)v}.`} />
    <p>The quadratic form gives us the second derivative of the loss along the direction <LaTeX math={String.raw`v`} />.</p>
    <p>When we establish that this expression is nonnegative for every direction at every parameter vector, we're showing that every one-dimensional restriction of the loss is convex.</p>
    <Curvature />
    <h2>7. Can different weights produce exactly the same predictions?</h2>
    <p>Let's say I accidentally entered my friend's study hours twice while preparing the dataset.</p>
    <p>For simplicity, we'll temporarily ignore the remaining features and the intercept.</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Course</th><th scope="col">Study hours</th><th scope="col">Study hours (again)</th><th scope="col">Passed</th></tr></thead><tbody>
      <tr><td>Calculus</td><td>2</td><td>2</td><td>0</td></tr>
      <tr><td>Physics</td><td>4</td><td>4</td><td>0</td></tr>
      <tr><td>Probability</td><td>3</td><td>3</td><td>1</td></tr>
      <tr><td>Linear Algebra</td><td>7</td><td>7</td><td>1</td></tr>
      <tr><td>Machine Learning</td><td>8</td><td>8</td><td>1</td></tr>
      <tr><td>Statistics</td><td>6</td><td>6</td><td>0</td></tr>
    </tbody></table></div>
    <p>Our design matrix is</p>
    <LaTeX displayMode math={String.raw`X=\begin{bmatrix}2&2\\4&4\\3&3\\7&7\\8&8\\6&6\end{bmatrix}.`} />
    <p>Consider two different parameter vectors.</p>
    <LaTeX displayMode math={String.raw`w_A=\begin{bmatrix}2\\-1\end{bmatrix},\qquad w_B=\begin{bmatrix}0.5\\0.5\end{bmatrix}.`} />
    <p>Do these two models produce the same predictions?</p>
    <p>For arbitrary inputs,</p>
    <LaTeX displayMode math={String.raw`z_A=2x_1-x_2`} />
    <p>and</p>
    <LaTeX displayMode math={String.raw`z_B=0.5x_1+0.5x_2.`} />
    <p>They are equal only when</p>
    <LaTeX displayMode math={String.raw`x_1=x_2.`} />
    <p>But that's exactly the situation we have created.</p>
    <p>For every observation in our dataset,</p>
    <LaTeX displayMode math={String.raw`x_1=x_2=x.`} />
    <p>Therefore,</p>
    <LaTeX displayMode math={String.raw`z=(w_1+w_2)x.`} />
    <p>Both parameter vectors give us</p>
    <LaTeX displayMode math={String.raw`z_A=z_B=x.`} />
    <p>Consequently, they produce identical logits, identical predicted probabilities and identical losses.</p>
    <p>In fact, any parameter vector satisfying</p>
    <LaTeX displayMode math={String.raw`w_1+w_2=1`} />
    <p>will produce the same predictions as these two models.</p>
    <p>The data provide information about the sum of the two weights. They provide no information about how that sum should be distributed between them.</p>
    <p>This is an example of <strong>non-identifiability</strong>.</p>
    <h3>The null space of the design matrix</h3>
    <p>Consider the vector</p>
    <LaTeX displayMode math={String.raw`v=\begin{bmatrix}1\\-1\end{bmatrix}.`} />
    <p>Multiplying by <LaTeX math={String.raw`X`} />,</p>
    <LaTeX displayMode math={String.raw`Xv=\begin{bmatrix}2&2\\4&4\\3&3\\7&7\\8&8\\6&6\end{bmatrix}\begin{bmatrix}1\\-1\end{bmatrix}=\begin{bmatrix}0\\0\\0\\0\\0\\0\end{bmatrix}.`} />
    <p>Therefore,</p>
    <LaTeX displayMode math={String.raw`v\in\operatorname{Null}(X).`} />
    <p>For any scalar <LaTeX math={String.raw`t`} />,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}X(w+tv)&=Xw+tXv\\&=Xw.\end{aligned}`} />
    <p>It follows that</p>
    <LaTeX displayMode math={String.raw`J(w+tv)=J(w).`} />
    <p>We can move arbitrarily far along this direction without changing the loss.</p>
    <p>What does the Hessian tell us about this direction?</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}v^\top Hv&=\frac1n(Xv)^\top D(Xv)\\&=0.\end{aligned}`} />
    <p>We've found a direction along which the loss is completely flat.</p>
    <h3>Convexity versus strict convexity</h3>
    <p>For any finite parameter vector,</p>
    <LaTeX displayMode math={String.raw`0<p_i<1.`} />
    <p>Consequently,</p>
    <LaTeX displayMode math={String.raw`p_i(1-p_i)>0,`} />
    <p>which means that <LaTeX math={String.raw`D`} /> is positive definite.</p>
    <p>Recall that</p>
    <LaTeX displayMode math={String.raw`v^\top Hv=\frac1n\sum_{i=1}^{n}p_i(1-p_i)(x_i^\top v)^2.`} />
    <p>This expression can be zero only if</p>
    <LaTeX displayMode math={String.raw`Xv=0.`} />
    <p>Hence,</p>
    <LaTeX displayMode math={String.raw`\boxed{\operatorname{Null}(H)=\operatorname{Null}(X)}`} />
    <p>If <LaTeX math={String.raw`X`} /> has full column rank, the only vector satisfying <LaTeX math={String.raw`Xv=0`} /> is the zero vector.</p>
    <p>Therefore,</p>
    <LaTeX displayMode math={String.raw`v^\top Hv>0\qquad\forall v\neq0.`} />
    <p>The Hessian is positive definite, and the objective is strictly convex.</p>
    <p>More generally, if</p>
    <LaTeX displayMode math={String.raw`\operatorname{rank}(X)=k<d,`} />
    <p>then by the rank-nullity theorem,</p>
    <LaTeX displayMode math={String.raw`\dim\operatorname{Null}(X)=d-k.`} />
    <p>There are <LaTeX math={String.raw`d-k`} /> independent parameter directions along which the predicted probabilities remain unchanged.</p>
    <h2>8. Does a strictly convex loss guarantee that we have a solution?</h2>
    <p>Let's return to our original dataset.</p>
    <p>There is something a little suspicious about the attendance column.</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Course</th><th scope="col">Attendance (%)</th><th scope="col">Passed</th></tr></thead><tbody>
      <tr><td>Calculus</td><td>60</td><td>0</td></tr>
      <tr><td>Physics</td><td>75</td><td>0</td></tr>
      <tr><td>Statistics</td><td>80</td><td>0</td></tr>
      <tr><td>Linear Algebra</td><td>85</td><td>1</td></tr>
      <tr><td>Probability</td><td>90</td><td>1</td></tr>
      <tr><td>Machine Learning</td><td>95</td><td>1</td></tr>
    </tbody></table></div>
    <p>Apparently, my friend could have saved himself the trouble of studying and just attended lectures.</p>
    <p>At least that's what these six observations might lead us to believe.</p>
    <p>Consider a logistic regression model using attendance alone.</p>
    <LaTeX displayMode math={String.raw`p_i=\sigma(w a_i+b)`} />
    <p>where <LaTeX math={String.raw`a_i`} /> represents attendance.</p>
    <p>Choose the parameters</p>
    <LaTeX displayMode math={String.raw`w=c,\qquad b=-82.5c`} />
    <p>for some <LaTeX math={String.raw`c>0`} />.</p>
    <p>Then</p>
    <LaTeX displayMode math={String.raw`p_i=\sigma(c(a_i-82.5)).`} />
    <p>For every exam he passed,</p>
    <LaTeX displayMode math={String.raw`a_i-82.5>0.`} />
    <p>For every exam he failed,</p>
    <LaTeX displayMode math={String.raw`a_i-82.5<0.`} />
    <p>What happens as we increase <LaTeX math={String.raw`c`} />?</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Course</th><th scope="col">Attendance</th><th scope="col">Actual outcome</th><th scope="col"><LaTeX math={String.raw`c=0.1`} /></th><th scope="col"><LaTeX math={String.raw`c=1`} /></th><th scope="col"><LaTeX math={String.raw`c=5`} /></th></tr></thead><tbody>
      <tr><td>Physics</td><td>75</td><td>0</td><td>0.321</td><td>0.00055</td><td>≈0</td></tr>
      <tr><td>Statistics</td><td>80</td><td>0</td><td>0.438</td><td>0.076</td><td>≈0</td></tr>
      <tr><td>Linear Algebra</td><td>85</td><td>1</td><td>0.562</td><td>0.924</td><td>≈1</td></tr>
      <tr><td>Probability</td><td>90</td><td>1</td><td>0.679</td><td>0.99945</td><td>≈1</td></tr>
    </tbody></table></div>
    <p>The classification boundary remains at 82.5%.</p>
    <p>However, the model becomes increasingly confident in its predictions.</p>
    <p>As <LaTeX math={String.raw`c\to\infty`} />,</p>
    <LaTeX displayMode math={String.raw`p_i\to\begin{cases}1,&y_i=1\\0,&y_i=0.\end{cases}`} />
    <p>Consequently,</p>
    <LaTeX displayMode math={String.raw`J(w,b)\to0.`} />
    <p>But for any finite <LaTeX math={String.raw`c`} />,</p>
    <LaTeX displayMode math={String.raw`0<p_i<1,`} />
    <p>so the loss remains strictly positive.</p>
    <p>Thus,</p>
    <LaTeX displayMode math={String.raw`\inf_{w,b}J(w,b)=0,`} />
    <p>but no finite parameter vector attains this value.</p>
    <p>This is the problem of <strong>complete separation</strong>.</p>
    <p>Interestingly, the original design matrix with all four features and the intercept has full column rank. Its logistic regression objective is strictly convex, yet it has no finite minimizer.</p>
    <p>Strict convexity guarantees <strong>at most one minimizer</strong>. It doesn't guarantee that a minimizer exists.</p>
    <Separation />
    <h2>9. What happens if we train a model with duplicate features?</h2>
    <p>Let's go back to our duplicated study-hours example.</p>
    <p>Suppose I initialize the weights as</p>
    <LaTeX displayMode math={String.raw`w_1^{(0)}=2,\qquad w_2^{(0)}=-1.`} />
    <p>Will gradient descent eventually realize that the two features contain exactly the same information and assign equal weights to them?</p>
    <p>Recall that</p>
    <LaTeX displayMode math={String.raw`\frac{\partial J}{\partial w_j}=\frac1n\sum_{i=1}^{n}(p_i-y_i)x_{ij}.`} />
    <p>Since the two feature columns are identical,</p>
    <LaTeX displayMode math={String.raw`\frac{\partial J}{\partial w_1}=\frac{\partial J}{\partial w_2}.`} />
    <p>Let's denote this common gradient by <LaTeX math={String.raw`g_t`} />.</p>
    <p>The gradient descent updates are</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}w_1^{(t+1)}&=w_1^{(t)}-\alpha g_t\\w_2^{(t+1)}&=w_2^{(t)}-\alpha g_t.\end{aligned}`} />
    <p>Subtracting the two equations,</p>
    <LaTeX displayMode math={String.raw`w_1^{(t+1)}-w_2^{(t+1)}=w_1^{(t)}-w_2^{(t)}.`} />
    <p>Applying this recursively,</p>
    <LaTeX displayMode math={String.raw`\boxed{w_1^{(t)}-w_2^{(t)}=w_1^{(0)}-w_2^{(0)}}`} />
    <p>In our case,</p>
    <LaTeX displayMode math={String.raw`w_1^{(t)}-w_2^{(t)}=3.`} />
    <p>I could train this model for a million iterations using ordinary gradient descent, and the difference between the two weights would remain exactly 3 in exact arithmetic.</p>
    <p>Why?</p>
    <p>The gradient lies in the column space of <LaTeX math={String.raw`X^\top`} />, which is orthogonal to the null space of <LaTeX math={String.raw`X`} />.</p>
    <p>For any <LaTeX math={String.raw`v\in\operatorname{Null}(X)`} />,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}v^\top\nabla J(w)&=\frac1n v^\top X^\top(p-y)\\&=\frac1n(Xv)^\top(p-y)\\&=0.\end{aligned}`} />
    <p>Gradient descent therefore preserves the component of the initialization lying in the null space of the design matrix.</p>
    <h2>10. L2 regularization</h2>
    <p>Consider the regularized objective</p>
    <LaTeX displayMode math={String.raw`J_\lambda(w)=J(w)+\frac{\lambda}{2}\|w\|_2^2,\qquad\lambda>0.`} />
    <p>For simplicity, we'll regularize all parameters, including the intercept whenever it is present.</p>
    <p>Recall our two parameter vectors.</p>
    <LaTeX displayMode math={String.raw`w_A=(2,-1)^\top,\qquad w_B=(0.5,0.5)^\top.`} />
    <p>Both produce identical predictions on our duplicated-feature dataset.</p>
    <p>However,</p>
    <LaTeX displayMode math={String.raw`\|w_A\|_2^2=2^2+(-1)^2=5`} />
    <p>whereas</p>
    <LaTeX displayMode math={String.raw`\|w_B\|_2^2=0.5^2+0.5^2=0.5.`} />
    <p>The regularized objective assigns a lower loss to <LaTeX math={String.raw`w_B`} />.</p>
    <p>More generally, suppose we fix the sum of the weights.</p>
    <LaTeX displayMode math={String.raw`w_1+w_2=c.`} />
    <p>Which pair minimizes the squared norm?</p>
    <p>Using the identity</p>
    <LaTeX displayMode math={String.raw`w_1^2+w_2^2=\frac12(w_1+w_2)^2+\frac12(w_1-w_2)^2,`} />
    <p>we get</p>
    <LaTeX displayMode math={String.raw`w_1^2+w_2^2=\frac{c^2}{2}+\frac{(w_1-w_2)^2}{2}.`} />
    <p>For a fixed <LaTeX math={String.raw`c`} />, this quantity is minimized when</p>
    <LaTeX displayMode math={String.raw`\boxed{w_1=w_2=\frac c2}.`} />
    <h3>How does regularization change the Hessian?</h3>
    <p>Differentiating the regularized objective,</p>
    <LaTeX displayMode math={String.raw`\nabla J_\lambda(w)=\frac1nX^\top(p-y)+\lambda w.`} />
    <p>Differentiating again,</p>
    <LaTeX displayMode math={String.raw`\boxed{H_\lambda=\frac1nX^\top DX+\lambda I}`} />
    <p>For any nonzero vector <LaTeX math={String.raw`v`} />,</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}v^\top H_\lambda v&=\frac1n(Xv)^\top D(Xv)+\lambda\|v\|^2\\&\geq\lambda\|v\|^2\\&>0.\end{aligned}`} />
    <p>Even along the directions where the original loss was completely flat, we now have positive curvature.</p>
    <p>Moreover, since the original loss is nonnegative,</p>
    <LaTeX displayMode math={String.raw`J_\lambda(w)\geq\frac{\lambda}{2}\|w\|^2.`} />
    <p>Therefore,</p>
    <LaTeX displayMode math={String.raw`\lim_{\|w\|\to\infty}J_\lambda(w)=\infty.`} />
    <p>The regularized objective is continuous, coercive and strongly convex. It consequently has a unique finite minimizer.</p>
    <p>This also resolves the problem we encountered with the attendance feature. We can no longer reduce the objective indefinitely by increasing the magnitude of the separating weights.</p>
    <h3>What happens to the difference between the weights?</h3>
    <p>The regularized gradient descent updates become</p>
    <LaTeX displayMode math={String.raw`\begin{aligned}w_1^{(t+1)}&=w_1^{(t)}-\alpha(g_t+\lambda w_1^{(t)})\\w_2^{(t+1)}&=w_2^{(t)}-\alpha(g_t+\lambda w_2^{(t)}).\end{aligned}`} />
    <p>Subtracting the two equations,</p>
    <LaTeX displayMode math={String.raw`w_1^{(t+1)}-w_2^{(t+1)}=(1-\alpha\lambda)(w_1^{(t)}-w_2^{(t)}).`} />
    <p>Applying this recursively,</p>
    <LaTeX displayMode math={String.raw`\boxed{w_1^{(t)}-w_2^{(t)}=(1-\alpha\lambda)^t(w_1^{(0)}-w_2^{(0)})}`} />
    <p>For <LaTeX math={String.raw`0<\alpha\lambda<2`} />, the difference converges to zero.</p>
    <p>We can now compare the two cases.</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col"> </th><th scope="col">Ordinary logistic regression</th><th scope="col">L2-regularized logistic regression</th></tr></thead><tbody>
      <tr><td>Weight difference</td><td>Remains constant</td><td>Decays geometrically for suitable step sizes</td></tr>
      <tr><td>Curvature along the null space</td><td>Zero</td><td><LaTeX math={String.raw`\lambda`} /></td></tr>
      <tr><td>Uniqueness of parameters</td><td>Depends on the design matrix and existence of a solution</td><td>Guaranteed</td></tr>
      <tr><td>Finite solution under complete separation</td><td>No</td><td>Yes</td></tr>
    </tbody></table></div>
    <Training />
    <h2>11. A small experiment in NumPy</h2>
    <p>Let's verify our last result numerically.</p>
    <p>We'll use the same six exams, duplicate the study-hours feature and include an intercept.</p>
    <pre><code>{`import numpy as np

hours = np.array([2, 4, 3, 7, 8, 6], dtype=float)
scores = np.array([42, 58, 72, 85, 91, 55])

y = (scores >= 60).astype(float)

X = np.column_stack([
    hours,
    hours,
    np.ones_like(hours)
])`}</code></pre>
    <p>We'll initialize the two study-hour coefficients to 2 and −1, respectively.</p>
    <pre><code>{`def train(lam, lr=0.02, steps=2000):
    w = np.array([2., -1., 0.])
    gaps = [w[0] - w[1]]

    for _ in range(steps):
        z = X @ w
        p = np.exp(-np.logaddexp(0, -z))

        grad = X.T @ (p - y) / len(y) + lam * w
        w -= lr * grad

        gaps.append(w[0] - w[1])

    return np.array(gaps)`}</code></pre>
    <p>Training the two models,</p>
    <pre><code>{`unregularized = train(lam=0)
regularized = train(lam=0.1)`}</code></pre>
    <p>From our derivation, we expect the first model to preserve the initial weight difference.</p>
    <LaTeX displayMode math={String.raw`w_1^{(t)}-w_2^{(t)}=3.`} />
    <p>For the second model,</p>
    <LaTeX displayMode math={String.raw`w_1^{(t)}-w_2^{(t)}=3(1-0.02\times0.1)^t.`} />
    <p>We can check this directly.</p>
    <pre><code>{`t = np.arange(2001)

assert np.allclose(unregularized, 3)

assert np.allclose(
    regularized,
    3 * (1 - 0.02 * 0.1)**t
)`}</code></pre>
    <p>After 2,000 iterations, we obtain</p>
    <div className="scroll-table" tabIndex={0}><table><thead><tr><th scope="col">Model</th><th scope="col">Initial weight difference</th><th scope="col">Final weight difference</th></tr></thead><tbody>
      <tr><td>Without regularization</td><td>3.0000</td><td>3.0000</td></tr>
      <tr><td>With L2 regularization</td><td>3.0000</td><td>0.0547</td></tr>
    </tbody></table></div>
    <p>What I particularly like about this example is that we can predict exactly how the difference between the two weights will evolve before running a single iteration of gradient descent.</p>
    <p>We don't even need to know whether my friend passed any of his exams.</p>
    <Link href="/blog">Back to Writing</Link>
  </article>;
}
