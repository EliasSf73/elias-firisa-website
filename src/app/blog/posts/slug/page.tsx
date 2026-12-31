import React from 'react';
import Link from 'next/link';
import { LaTeX } from '@/components/LaTeX';
import ProjectionViews from '@/components/ProjectionViews';

const basePath = process.env.NODE_ENV === "production" ? "/elias-firisa-website" : "";

export const metadata = {
  title: 'Least Squares and Likelihood in Linear Regression',
  description: 'A note on linear regression from least squares and maximum likelihood.',
};

const LinearRegression = () => {
  return (
    <article className="reading-article mx-auto max-w-4xl rounded-[30px] border border-slate-700/70 bg-[var(--card)] px-6 py-10 shadow-[0_28px_80px_-54px_rgba(15,23,42,0.18)] backdrop-blur-xl sm:px-8 lg:px-12">
      <h1>Least Squares and Likelihood in Linear Regression</h1>
      {/* <p className="text-xl text-gray-500 mb-2">
        Connecting least squares with maximum likelihood estimation: Linear regression as both a geometric projection and a probabilistic model under Gaussian noise.
      </p> */}
      <p className="mb-8 text-sm uppercase tracking-[0.18em] text-slate-500">June 29, 2025</p>
      <p className="mb-6 text-sm italic text-slate-600">
        This note assumes basic linear algebra and probability.
      </p>

      <section>
        <h2>Introduction</h2>
        <p>
          Say my friend has a bunch of exams coming up, and I want to predict how well he’ll do on each one.
        </p>
        <p>
          His score probably depends on how much time he spends studying, how many practice problems he solves, how often he attends lectures and how much sleep he gets the night before. Let <LaTeX math={String.raw`y`} /> be his score out of 100.
          I’ll put these measurements in a feature vector <LaTeX math={String.raw`x = [x_1, \ldots, x_d]^\top`} />.

        </p>

        <p>
          How should I relate these features to <LaTeX math={String.raw`y`} />? In <strong>linear regression</strong>, I start by assuming the conditional mean is linear in the features, with an intercept.

        </p>
        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\mathbb{E}[y\mid x] = w_0 + w_1 x_1 + w_2 x_2 + \dots + w_d x_d`} displayMode={true} />
        </div>

        <p>
          This is the <strong>least squares perspective</strong>: find the weights <LaTeX math={String.raw`w_1, ..., w_d`} /> and bias <LaTeX math={String.raw`w_0`} /> that minimize the total squared error
          between the predicted and observed exam scores.
        </p>
        <p>
          Even if he studies for the same number of hours and solves just as many practice problems, I wouldn’t expect him to get exactly the same score on two different exams. So I’ll write

        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`y = w_0 + \sum_{j=1}^d w_j x_j + \varepsilon`} displayMode={true} />
        </div>
        <p>
          Here <LaTeX math={String.raw`\varepsilon`} /> is the deviation from the conditional mean. Do I need to know its distribution to fit the model? I’ll come back to this after deriving the least squares solution.

        </p>

      </section>
      <section>
        <h2>The Least Squares Perspective</h2>

        <p>
          I’ll use <LaTeX math={String.raw`b`} /> for the intercept <LaTeX math={String.raw`w_0`} /> and <LaTeX math={String.raw`w=[w_1,\ldots,w_d]^\top`} /> for the remaining coefficients. The prediction is

        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\hat y = w^\top x + b`} displayMode={true} />
        </div>

        <p>
          Now suppose we are given a dataset of <LaTeX math={String.raw`n`} /> examples,
          where each data point consists of a feature vector <LaTeX math={String.raw`x^{(i)} \in \mathbb{R}^d`} /> {''}
          and a corresponding target value <LaTeX math={String.raw`y^{(i)} \in \mathbb{R}`} />.
          Our goal is to find the parameters <LaTeX math={String.raw`w`} /> and <LaTeX math={String.raw`b`} /> {''}
          that minimize the sum of squared differences between <LaTeX math={String.raw`w^\top x^{(i)} + b`} /> and <LaTeX math={String.raw`y^{(i)}`} />.

        </p>
        <p>
          Suppose these are his results from six exams of comparable difficulty. I made up the numbers.
        </p>
        <div className="overflow-x-auto mb-6">
          <table className="w-full text-left tabular-nums">
            <thead><tr>{["Course", "Study hours", "Practice problems", "Attendance (%)", "Sleep (hours)", "Score (%)"].map(name => <th key={name} scope="col" className="p-2">{name}</th>)}</tr></thead>
            <tbody>
              {[["Calculus", 2,5,60,5,42], ["Physics", 4,12,75,6,58], ["Probability", 3,15,90,7,72], ["Linear Algebra", 7,25,85,8,85], ["Machine Learning", 8,30,95,7,91], ["Statistics", 6,20,80,4,55]].map(row => (
                <tr key={row[0]} className="border-t border-slate-700">{row.map((value, j) => <td key={j} className="p-2">{value}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>

        <p>
          In our notation, the four measurements after the course name correspond to a feature vector <LaTeX math={String.raw`x^{(i)}`} />,
          and the final column (the target) corresponds to <LaTeX math={String.raw`y^{(i)}`} />.
          If the dataset has <LaTeX math={String.raw`n`} /> rows and <LaTeX math={String.raw`d`} /> features, then:
        </p>

        <ul>
          <li><LaTeX math={String.raw`X \in \mathbb{R}^{n \times d}`} displayMode={true} /> is the matrix of feature vectors</li>
          <li><LaTeX math={String.raw`y \in \mathbb{R}^n`} /> is the vector of target values</li>
        </ul>

        <p>
          To measure how good our predictions are, we define the <strong>squared error loss</strong> for each data point:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\text{Error}^{(i)} = \left(y^{(i)} - w^\top x^{(i)} - b\right)^2`} displayMode={true} />
        </div>

        <p>
          Why square the error? Two useful properties of the resulting objective are that it’s

        </p>

        <ul>
          <li><strong>Differentiable</strong>, so we can compute the gradient directly.</li>
          <li><strong>Convex</strong>, so any stationary point is a global minimum. The coefficients are unique if the design matrix, including the intercept, has full column rank.</li>

        </ul>
        <p>
          For the figures, I’ll use only the first three exams, ordered by study time, and fit a line using study hours alone. Each blue point represents one exam. The dashed lines show the residuals, the vertical differences between the observed scores and the fitted line.

        </p>

        <div className="mt-4 mb-4 rounded-xl border border-slate-600/40 bg-slate-800/30 p-4">
          <svg viewBox="0 0 500 355" className="w-full" style={{ maxHeight: '380px' }}>
            {/* Axes */}
            <line x1="60" y1="310" x2="480" y2="310" stroke="#475569" strokeWidth="1" />
            <line x1="60" y1="310" x2="60" y2="20" stroke="#475569" strokeWidth="1" />
            {/* Axis labels */}
            <text x="270" y="348" textAnchor="middle" fill="#526274" fontSize="12" fontFamily="inherit">Study hours</text>
            <text x="18" y="155" textAnchor="middle" fill="#526274" fontSize="12" fontFamily="inherit" transform="rotate(-90, 18, 155)">Exam score (%)</text>
            {/* Grid lines */}
            {[60, 110, 160, 210, 260].map((y, i) => (
              <line key={`g${i}`} x1="60" y1={y} x2="480" y2={y} stroke="#334155" strokeWidth="0.5" strokeDasharray="4 4" />
            ))}
            {/* Y-axis ticks */}
            {[30,40,50,60,70,80].map(score => ({y: 460 - 5 * score, l: score})).map((t, i) => (
              <text key={`yt${i}`} x="50" y={t.y + 4} textAnchor="end" fill="#64748b" fontSize="10">{t.l}</text>
            ))}
            {/* X-axis ticks */}
          {[{x: 100, l: '2'}, {x: 270, l: '3'}, {x: 440, l: '4'}].map((t, i) => (
              <text key={`xt${i}`} x={t.x} y="322" textAnchor="middle" fill="#64748b" fontSize="10">{t.l}</text>
            ))}
            {/* Regression line */}
          <line x1="100" y1={640/3} x2="440" y2={400/3} stroke="#f87171" strokeWidth="2" />
            {/* Data points and residuals */}
            {[
          {x: 100, y: 250, py: 640/3}, {x: 270, y: 100, py: 520/3}, {x: 440, y: 170, py: 400/3},

            ].map((p, i) => (
              <g key={`p${i}`}>
                <line x1={p.x} y1={p.y} x2={p.x} y2={p.py} stroke="#526274" strokeWidth="1" strokeDasharray="3 3" opacity="0.5" />
                <circle cx={p.x} cy={p.y} r="4" fill="#60a5fa" opacity="0.85" />
              </g>
            ))}
            {/* Legend */}
            <circle cx="90" cy="25" r="4" fill="#60a5fa" />
            <text x="100" y="29" fill="#526274" fontSize="10">Data points</text>
            <line x1="170" y1="25" x2="190" y2="25" stroke="#f87171" strokeWidth="2" />
            <text x="196" y="29" fill="#526274" fontSize="10">Regression line</text>
            <line x1="300" y1="25" x2="318" y2="25" stroke="#526274" strokeWidth="1" strokeDasharray="3 3" />
            <text x="324" y="29" fill="#526274" fontSize="10">Residuals</text>
          </svg>
        </div>

        <p>
          For Probability, which he studied three hours for, the fitted line predicts <LaTeX math={String.raw`172/3 \approx 57.33`} />. He scored 72. The residual is <LaTeX math={String.raw`72-172/3=44/3`} /> percentage points, so this exam contributes <LaTeX math={String.raw`(44/3)^2`} /> to the sum of squared errors.

        </p>

        <p>
          The total error over the dataset is then the sum of these individual squared errors.
          This gives us the least squares objective function:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\mathcal{L}(w, b) = \sum_{i=1}^{n} \left(y^{(i)} - w^\top x^{(i)} - b\right)^2`} displayMode={true} />
        </div>

        <p>
          The optimal weights <LaTeX math={String.raw`w^*`} /> and intercept <LaTeX math={String.raw`b^*`} /> are those that minimize this loss:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\min_{w, b} \ \mathcal{L}(w, b)`} displayMode={true} />
        </div>

        <p>
          This optimization problem defines the classical formulation of linear regression.
          It’s purely geometric and algebraic: we are finding the linear function that best fits the data by minimizing squared deviation.
        </p>

        <p>
          To derive a closed-form solution, we express the entire dataset in matrix form.
          Let <LaTeX math={String.raw`X \in \mathbb{R}^{n \times d}`} /> be the matrix of feature vectors,
          where each row is a data point <LaTeX math={String.raw`x^{(i)\top}`} />  and  {''}
          <LaTeX math={String.raw` y \in \mathbb{R}^{n}`} /> be the vector of target values.
        </p>

        <p>
          To incorporate the intercept <LaTeX math={String.raw`b`} />, we augment <LaTeX math={String.raw`X`} />
          with a column of ones, forming <LaTeX math={String.raw`\tilde{X} \in \mathbb{R}^{n \times (d+1)}`} />:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\tilde{X} = \begin{bmatrix} x^{(1)\top} & 1 \\ x^{(2)\top} & 1 \\ \vdots & \vdots \\ x^{(n)\top} & 1 \end{bmatrix}`} displayMode={true} />
        </div>

        <p>
          Similarly, we define the augmented parameter vector:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\tilde{w} = \begin{bmatrix} w \\ b \end{bmatrix} \in \mathbb{R}^{d+1}`} displayMode={true} />
        </div>

        <p>
          Now the prediction for all data points becomes simply:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\hat{y} = \tilde{X} \tilde{w}`} />
        </div>

        <p>
          And the least squares loss can be written compactly as:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\mathcal{L}(\tilde{w}) = \|y - \tilde{X} \tilde{w}\|_2^2`} displayMode={true} />
        </div>

        <p>
          This is a standard quadratic minimization problem. Let’s expand the squared loss function
          <LaTeX math={String.raw`\mathcal{L}(\tilde{w}) = \|y - \tilde{X} \tilde{w}\|_2^2`} />
          {''} into a fully expanded quadratic form:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\mathcal{L}(\tilde{w}) = (y - \tilde{X} \tilde{w})^\top (y - \tilde{X} \tilde{w})`} displayMode={true} />
        </div>

        <p>
          Expanding this using standard matrix identities:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`= y^\top y - 2 \tilde{w}^\top \tilde{X}^\top y + \tilde{w}^\top \tilde{X}^\top \tilde{X} \tilde{w}`} displayMode={true} />
        </div>
        <p>
          Before we compute the gradient, let's confirm that {''}
          <LaTeX math={String.raw`\tilde{w}^\top \tilde{X}^\top \tilde{X} \tilde{w}`} />
          {''} is indeed a scalar (a single number), which justifies the symmetry trick used later in the derivation.
        </p>

        <p>
          Recall the matrix dimensions:
        </p>

        <ul className="pl-6 list-disc">
          <li>
            <LaTeX math={String.raw`\tilde{X} \in \mathbb{R}^{n \times (d+1)}`} />, data matrix with bias column added
          </li>
          <li>
            <LaTeX math={String.raw`\tilde{w} \in \mathbb{R}^{(d+1) \times 1}`} />, parameter vector
          </li>
        </ul>

        <p>
          Then we have:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\tilde{w}^\top \tilde{X}^\top \tilde{X} \tilde{w} \in \mathbb{R}^{1 \times 1}`} displayMode={true} />
        </div>

        <p>
          Here's the reasoning:
        </p>

        <ol className="pl-6 list-decimal">
          <li><LaTeX math={String.raw`\tilde{X} \tilde{w} \in \mathbb{R}^{n \times 1}`} />, the predicted values</li>
          <li><LaTeX math={String.raw`\tilde{X}^\top (\tilde{X} \tilde{w}) \in \mathbb{R}^{(d+1) \times 1}`} /></li>
          <li><LaTeX math={String.raw`\tilde{w}^\top (\tilde{X}^\top \tilde{X} \tilde{w}) \in \mathbb{R}^{1 \times 1}`} /></li>
        </ol>

        <p>
          Therefore, the whole expression collapses to a single real number.
          Since it's a scalar, we can freely take its transpose:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\tilde{w}^\top \tilde{X}^\top \tilde{X} \tilde{w} = (\tilde{w}^\top \tilde{X}^\top \tilde{X} \tilde{w})^\top = \tilde{w}^\top (\tilde{X}^\top \tilde{X})^\top \tilde{w}`} displayMode={true} />
        </div>

        <p>
          Which justifies the simplification in the gradient derivation.
        </p>

        <p>
          We now take the gradient of <LaTeX math={String.raw`\mathcal{L}(\tilde{w})`} /> with respect to <LaTeX math={String.raw`\tilde{w}`} />.
          Using standard vector calculus identities (listed below), we obtain:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\nabla_{\tilde{w}} \mathcal{L} = -2 \tilde{X}^\top y + 2 \tilde{X}^\top \tilde{X} \tilde{w}`} displayMode={true} />
        </div>

        <p>
          Setting the gradient to zero gives the first-order condition:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`-2 \tilde{X}^\top y + 2 \tilde{X}^\top \tilde{X} \tilde{w} = 0`} displayMode={true} />
        </div>

        <p>
          Cancelling the constant and rearranging, we get the <strong>normal equation</strong>:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\tilde{X}^\top \tilde{X} \tilde{w} = \tilde{X}^\top y`} displayMode={true} />
        </div>

        <p>
          And assuming <LaTeX math={String.raw`\tilde{X}^\top \tilde{X}`} /> is invertible, the unique solution is:
        </p>

        <div className="text-center mt-4 mb-4">
          <LaTeX math={String.raw`\tilde{w}^* = (\tilde{X}^\top \tilde{X})^{-1} \tilde{X}^\top y`} displayMode={true} />
        </div>

        <p>
          This is the closed-form solution to the least squares problem, derived directly from calculus and matrix algebra.
        </p>

        <div className="mt-6 rounded-[24px] border border-sky-700/40 bg-sky-950/40 p-5 text-sm text-slate-300">
          <strong>Matrix Derivative Reference:</strong>
          <p className="mt-2">
            The following identities were used in the derivation:
          </p>
          <ul className="list-disc list-inside mt-2">
            <li>
              <LaTeX math={String.raw`\frac{\partial}{\partial x} (x^\top A) = A`} /> (if <LaTeX math={String.raw`A`} /> is constant)
            </li>
            <li>
              <LaTeX math={String.raw`\frac{\partial}{\partial x} (Ax) = A`} />
            </li>
            <li>
              <LaTeX math={String.raw`\frac{\partial}{\partial x} (x^\top A x) = A^\top x + A x`} /> <br />
              (or <LaTeX math={String.raw`2 A x`} /> if <LaTeX math={String.raw`A`} /> is symmetric)
            </li>
          </ul>

        </div>

        <p>
          This is the closed-form solution to the linear regression problem.
          It gives us the optimal weights and intercept that minimize the total squared error across the training data.
        </p>

        <p>
          What does the normal equation tell us geometrically? The fitted vector is the

          <strong> orthogonal projection of the target vector</strong> <LaTeX math={String.raw`y \in \mathbb{R}^n`} />
          onto the column space of the design matrix <LaTeX math={String.raw`\tilde{X}`} />.
        </p>

        <p>
          In other words, the predicted values <LaTeX math={String.raw`\hat{y} = \tilde{X} \tilde{w} `} /> {''}
          live in the subspace spanned by the feature vectors (the columns of <LaTeX math={String.raw`\tilde{X}`} />).
          Among all possible vectors in this subspace, <LaTeX math={String.raw`\hat{y}`} /> is the one closest to
          the true output <LaTeX math={String.raw`y`} /> in Euclidean distance.
        </p>

        <p>

          This makes <LaTeX math={String.raw`\hat{y}`} /> the <em>best linear approximation</em> of <LaTeX math={String.raw`y`} /> {''}
          using the available features. The residual vector <LaTeX math={String.raw`y - \hat{y}`} /> is
          <strong> orthogonal</strong> to the subspace spanned by the feature vectors.
        </p>

        <p>
          With only three data points, this subspace can actually be drawn. Stack the three targets into one vector
          {" "}<LaTeX math={String.raw`y \in \mathbb{R}^3`} />, one axis per data point. Each choice of line is then one
          point <LaTeX math={String.raw`\tilde{X}\tilde{w}`} /> on the plane spanned by the two columns of
          {" "}<LaTeX math={String.raw`\tilde{X}`} />, and the best line is the point of that plane closest to
          {" "}<LaTeX math={String.raw`y`} />.
        </p>

        <ProjectionViews />

        <p>
          The picture also gives the normal equations a second time, with no calculus. At the best fit the residual
          {" "}<LaTeX math={String.raw`y - \tilde{X}\tilde{w}`} /> is perpendicular to the plane, so it is perpendicular
          to every column of <LaTeX math={String.raw`\tilde{X}`} />: its dot product with each column is zero. Stacking
          those dot products into one vector gives
        </p>

        <LaTeX math={String.raw`\tilde{X}^\top \left(y - \tilde{X}\tilde{w}\right) = 0 \quad\Longleftrightarrow\quad \tilde{X}^\top \tilde{X}\,\tilde{w} = \tilde{X}^\top y,`} displayMode={true} />

        <p>
          exactly the equations the gradient gave us above. Setting the gradient to zero and dropping a perpendicular are
          the same condition.
        </p>

        <figure className="my-8">
          <video
            className="block w-full rounded-lg border border-slate-700/60"
            controls
            muted
            playsInline
            preload="none"
            poster={`${basePath}/videos/exam-projection.png`}
          >
            <source src={`${basePath}/videos/exam-projection.mp4`} type="video/mp4" />
          </video>
          <figcaption className="mt-2 text-sm text-slate-400">
            The same three points, from the scatter plot to data space: every line is a point on the plane, and the best
            one is the foot of the perpendicular from <em>y</em>.
          </figcaption>
        </figure>

        <section>
          <h2>The Probabilistic Interpretation: Linear Regression as Maximum Likelihood</h2>

          <p>
            In the previous section, we viewed linear regression purely as a geometric problem:
            we projected the target vector <LaTeX math={String.raw`y`} /> onto the column space of the design matrix <LaTeX math={String.raw`\tilde{X}`} />.
          We didn’t need to specify a distribution for the noise to do that.

          </p>

          <p>
          Suppose my friend prepares the same way for another exam. How likely is he to score above 60? To answer that, I need a model for the distribution of <LaTeX math={String.raw`y`} /> given <LaTeX math={String.raw`x`} />.

          </p>

          <div className="text-center mt-4 mb-4">
            <LaTeX math={String.raw`y^{(i)} = w^\top x^{(i)} + b + \varepsilon^{(i)}`} displayMode={true} />
          </div>

          <p>
            We model the noise as Gaussian:
          </p>

          <div className="text-center mt-4 mb-4">
            <LaTeX math={String.raw`\varepsilon^{(i)} \sim \mathcal{N}(0, \sigma^2)`} displayMode={true} />
          </div>
          <p>
            But why assume the noise <LaTeX math={String.raw`\varepsilon`} /> is Gaussian in the first place?
          One motivation comes from the principle of
            <strong> maximum entropy</strong>.
          </p>

          <p>
          Among continuous distributions on the real line with a fixed mean and finite positive variance, the Gaussian has the highest differential entropy. That alone doesn’t tell me whether the errors in predicting exam scores are Gaussian. Scores are bounded between 0 and 100, so the Gaussian model is an approximation here.

          </p>

          <p>
            The Gaussian noise assumption implies that for each data point, the target value {''}
            <LaTeX math={String.raw`y^{(i)}`} /> is normally distributed around the linear prediction {''}
            <LaTeX math={String.raw`w^\top x^{(i)} + b`} /> with variance <LaTeX math={String.raw`\sigma^2`} />:
          </p>

          <div className="text-center mt-4 mb-4">
            <LaTeX math={String.raw`p(y^{(i)} \mid x^{(i)}) = \mathcal{N}(y^{(i)} \mid w^\top x^{(i)} + b, \sigma^2)=\frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(y^{(i)} - w^\top x^{(i)} - b)^2}{2\sigma^2} \right)`} displayMode={true} />
          </div>
          <p>
            The goal of maximum likelihood is to choose parameters <LaTeX math={String.raw`w`} /> and {''}<LaTeX math={String.raw`b`} />
          that maximize the joint conditional density of the observed exam scores. Assuming the errors are independent given the inputs, we can write the likelihood as follows.

          </p>

          <div className="text-center mt-4 mb-4">
            <LaTeX
              math={String.raw`\begin{aligned} \mathcal{L}(w, b) &= \prod_{i=1}^{n} p(y^{(i)} \mid x^{(i)}; w, b) \\ &= \prod_{i=1}^{n} \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(y^{(i)} - w^\top x^{(i)} - b)^2}{2\sigma^2}\right) \end{aligned}`}
              displayMode={true}
            />
          </div>

          <p>
            Using the product rule for exponentials, we simplify the product:
          </p>

          <div className="text-center mt-4 mb-4">
            <LaTeX
              math={String.raw`\mathcal{L}(w, b) = \left(\frac{1}{\sqrt{2\pi\sigma^2}}\right)^n \cdot \exp\left( -\frac{1}{2\sigma^2} \sum_{i=1}^{n} (y^{(i)} - w^\top x^{(i)} - b)^2 \right)`}
              displayMode={true}
            />
          </div>

          <p>
          Since the logarithm is strictly increasing, maximizing the likelihood is equivalent to minimizing the negative <strong>log-likelihood</strong>.

          </p>

          <div className="text-center mt-4 mb-4">
            <LaTeX
              math={String.raw`-\log \mathcal{L}(w, b) = \frac{n}{2} \log(2\pi\sigma^2) + \frac{1}{2\sigma^2} \sum_{i=1}^{n} (y^{(i)} - w^\top x^{(i)} - b)^2`}
              displayMode={true}
            />
          </div>

          <p>
            Notice that the first term <LaTeX math={String.raw`\frac{n}{2} \log(2\pi\sigma^2)`} /> is constant with respect to {''}
            <LaTeX math={String.raw`w`} /> and <LaTeX math={String.raw`b`} />, so it has no effect on the optimization.
          </p>

          <p>
            To make this explicit, let’s compute the partial derivatives with respect to the parameters:
          </p>

          <div className="text-center mt-4 mb-4">
            <LaTeX
              math={String.raw`\begin{aligned} \frac{\partial}{\partial w, b} \left[-\log \mathcal{L}(w, b)\right] &= \frac{\partial}{\partial w, b} \left[ \frac{n}{2} \log(2\pi\sigma^2) + \frac{1}{2\sigma^2} \sum_{i=1}^{n} (y^{(i)} - w^\top x^{(i)} - b)^2 \right] \\ &= 0 + \frac{1}{2\sigma^2} \frac{\partial}{\partial w, b} \sum_{i=1}^{n} (y^{(i)} - w^\top x^{(i)} - b)^2 \end{aligned}`}
              displayMode={true}
            />
          </div>

          <p>
            This shows that the constant term vanishes under differentiation, and what remains is proportional to
            the gradient of the squared loss function.
          </p>

          <p>
            Therefore, maximizing the log-likelihood is equivalent to minimizing the following (negative log-likelihood):
          </p>

          <div className="text-center mt-4 mb-4">
            <LaTeX
              math={String.raw`\text{Minimize: } \sum_{i=1}^{n} (y^{(i)} - w^\top x^{(i)} - b)^2.`}
              displayMode={true}
            />
          </div>

          <p>
          This is the same objective we minimized in the first section.

          </p>

          {/* <p>
    Since the data points are assumed to be i.i.d., the likelihood of the full dataset is the product of the individual densities:
  </p>

  <div className="text-center mt-4 mb-4">
    <LaTeX math={String.raw`\mathcal{L}(w, b) = \prod_{i=1}^{n} \frac{1}{\sqrt{2\pi\sigma^2}} \exp\left(-\frac{(y^{(i)} - w^\top x^{(i)} - b)^2}{2\sigma^2}\right)`} displayMode={true} />
  </div>

  <p>
    To simplify optimization, we take the logarithm of the likelihood (log-likelihood):
  </p>

  <div className="text-center mt-4 mb-4">
    <LaTeX math={String.raw`\log \mathcal{L}(w, b) = -\frac{n}{2} \log(2\pi\sigma^2) - \frac{1}{2\sigma^2} \sum_{i=1}^{n} (y^{(i)} - w^\top x^{(i)} - b)^2`} displayMode={true} />
  </div> */}

          <div className="text-center mt-4 mb-4">
            <LaTeX math={String.raw`\min_{w, b} \sum_{i=1}^{n} (y^{(i)} - w^\top x^{(i)} - b)^2.`} displayMode={true} />
          </div>

          <section>
            <h2>Conclusion</h2>

          <p>Did I need to assume Gaussian noise to fit the line? No. The normal equations followed directly from minimizing the squared error. They tell us that the residual is orthogonal to every column of <LaTeX math={String.raw`\tilde X`} />.</p>
          <p>The Gaussian assumption answers a different question. If the errors are conditionally independent and Gaussian with mean zero and a common variance, which values of <LaTeX math={String.raw`w`} /> and <LaTeX math={String.raw`b`} /> maximize the likelihood of the observations? We end up solving the same least squares problem.</p>

            <hr className="my-6" />

            <p className="rounded-[22px] border border-slate-600/50 bg-slate-800/60 px-4 py-4 text-sm text-slate-300">
              This post was inspired by a lecture and exam question from the
              <strong> Machine Learning (CS376)</strong> course at KAIST, taught by {''}
              <a href="https://sites.google.com/view/npark/home?authuser=0" target="_blank" rel="noopener noreferrer">
                Professor Noseong Park
              </a>.
            </p>

          </section>

        </section>

      </section>

      {/* Add the rest of the sections here */}

      <div className="mt-8">
        <Link
          href="/blog"
          className="inline-flex text-sm font-semibold text-slate-800 underline decoration-slate-400 underline-offset-4 transition hover:text-slate-950"
        >
          Back to Writing
        </Link>
      </div>
    </article>
  );
};

export default LinearRegression;
