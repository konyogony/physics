---
title: Wave Function
order: 2
---

# Wave Function

[Lecture 3](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-3/) introduces a new concept that connects a lot of the quantum physics together, such as the wave function.

But before we go into the new content, let us revise what we already know -- the de Broglie relations. We know that $\lambda = \frac{h}{p}$ and that $E=h\nu$, but now we can re-write them in a better fashion in terms of $\hbar = \frac{h}{2\pi}$.
We know that $w=2\pi\nu$, hence we can say that $E=\frac{h}{2\pi} \cdot 2\pi\nu = \hbar w$. Also, recall that the wavenumber $k$ is defined as $k=\frac{2\pi}{\lambda}$, hence we can rewrite momentum as $p=\frac{h}{2\pi}\frac{2\pi}{\lambda} = \hbar k$.
We have basically defined our energy and momentum in terms of angular velocity $w$, wavenumber $k$ and the reduced Planck's constant $\hbar$. Now back onto the wave function.

In classical mechanics, we can describe any system in terms of the position $x$ and momentum $p$. Now, both of those quantities are encoded into the so-called wave function $\psi(x)$. This wave function is a complex function, which should be continuous, normalisable and single-valued.

The wave function may seem daunting, but actually works on a very simple principle. It accepts a position argument $x$, which tells us how likely it is to locate the particle at said position.
This is achieved using probability density. It is said that $\left|\psi(x)\right|^2$ gives us the probability density at a particular point in space, and $\mathbb{P}(x, dx)=\left|\psi(x)\right|^2dx$ gives us the probability to find the particle in a tiny strip $dx$.
The notation used for probability would be $\mathbb{P}(x,dx)$, where we have two parameters, and $\mathbb{P}(x)$ for probability density where we have only one.

Let's also now recap what it means to take the norm squared of a complex number. We can say that for a complex number $z=a+bi$, where $i=\sqrt{-1}$ and $a,b\in \mathbb{R}$, norm squared will mean to take the magnitude of $z^2=(a+bi)^2=a^2-b^2+2abi$.

This is equivalent to $|a^2-b^2+2abi|=\sqrt{(a^2-b^2)^2+(2ab)^2}$, which simplifies nicely to $|z^2| = \sqrt{(a^2+b^2)^2} = a^2+b^2$. However, the same result can be achieved using complex conjugation: $|z^2| = z^*z$ where $z^* = a-bi$.

Going back to probability, we can also say that the probability to find a particle between $x_1$ and $x_2$ can be given by $\int_{x_1}^{x_2}dx\,\left|\psi(x)\right|^2 = \int_{x_1}^{x_2}dx\,\psi^*(x)\psi(x)$. However, it is important to remember to normalise the wave function, so that $\int_{\text{All}}dx\,\left|\psi\right|^2=1$.

Here are some examples of the wave functions we may encounter. We will plot the real part of $\psi$ against $x$, followed by the probability density $\mathbb{P(x)}$.

We may encounter a wave function with a spike in a certain position $x_1$. This means that we are able to identify that $x\sim x_1$ and that the uncertainty is $\Delta x \sim \text{small}$.

```tikz
\begin{tikzpicture}
  \draw[->] (-0.3, 3.4) -- (6.5, 3.4) node[right] {$x$};
  \draw[->] (0, 3.1) -- (0, 5.7) node[above] {$\mathrm{Re}(\psi)$};
  \draw (3.2, 3.48) -- (3.2, 3.32) node[below] {$x_1$};
  \draw[very thick] (0, 3.4) -- (2.9, 3.4)
    .. controls (3.08, 3.4) and (3.14, 3.8) .. (3.2, 5.3)
    .. controls (3.26, 3.8) and (3.32, 3.4) .. (3.5, 3.4)
    -- (6.1, 3.4);
  \draw[->] (-0.3, 0) -- (6.5, 0) node[right] {$x$};
  \draw[->] (0, -0.3) -- (0, 2.3) node[above] {$\mathrm{P}(x)$};
  \draw (3.2, 0.08) -- (3.2, -0.08) node[below] {$x_1$};
  \draw[very thick] (0, 0) -- (2.9, 0)
    .. controls (3.08, 0) and (3.14, 0.4) .. (3.2, 1.9)
    .. controls (3.26, 0.4) and (3.32, 0) .. (3.5, 0)
    -- (6.1, 0);
\end{tikzpicture}
```

However, we may encounter an example with a definite wave function, such as $\psi(x) = e^{-ik_1x}$. As you can see (the function is not normalised properly), we also get a constant value of one when converting to the probability density.
This can be explained by the following: $\left|e^{-ik_1x}\right|^2 = e^{-ik_1x}\cdot e^{ik_1x} = 1$. We can say that $x\sim \text{unknown}$ and that $\Delta x \sim \text{large}$.

```tikz
\begin{tikzpicture}
  \draw[->] (-0.3, 4.2) -- (6.5, 4.2) node[right] {$x$};
  \draw[->] (0, 3.0) -- (0, 5.6) node[above] {$\mathrm{Re}(\psi)$};
  \node at (5.0, 5.45) {$\psi(x) = e^{-ik_1 x}$};
  \draw[very thick, domain=0:6.1, samples=120]
    plot (\x, {4.2 + 0.9*cos(180*\x)});
  \draw[->] (-0.3, 0) -- (6.5, 0) node[right] {$x$};
  \draw[->] (0, -0.3) -- (0, 2.3) node[above] {$\mathrm{P}(x)$};
  \draw[very thick] (0, 1.2) -- (6.1, 1.2);
  \node[above] at (5.3, 1.25) {\small $\mathrm{P}(x) = 1$};
\end{tikzpicture}
```

So all these graphs tell us about the particle's position. What about its momentum? Recall that $p=\hbar k$. This means that we can find the momentum of a particle, only when we have a definite wavelength $\lambda$, or a definite wavenumber $k$.

We can approach this using Fourier Series. Let $\tilde{\psi}(p)$ be the wavefunction that says how likely we are to find the momentum $p_1$ at the point $p_1$. This would work the same way as position, where $\left|\tilde{\psi}(p)\right|^2$ would give the probability density of momentum.
We also know that we can build up any continuous function $f(x)$ in terms of a sum of waves. As we add more and more waves, we get a sharper and sharper peak.

```tikz
\begin{tikzpicture}
  \draw[->] (-0.2, 0) -- (4.3, 0) node[right] {$x$};
  \draw[->] (0, -0.6) -- (0, 1.6) node[above] {\small waves};
  \draw[dashed, gray] (2.1, -0.5) -- (2.1, 0.7);
  \node[below] at (2.1, -0.5) {\small $x_1$};
  \draw[thin, gray, domain=0.1:4.1, samples=140]
    plot (\x, {0.42*cos(75*(\x-2.1))});
  \draw[thin, gray, domain=0.1:4.1, samples=140]
    plot (\x, {0.42*cos(150*(\x-2.1))});
  \draw[thin, gray, domain=0.1:4.1, samples=140]
    plot (\x, {0.42*cos(225*(\x-2.1))});
  \draw[thin, gray, domain=0.1:4.1, samples=160]
    plot (\x, {0.42*cos(375*(\x-2.1))});
  \draw[->, thick] (4.75, 0.6) -- (5.85, 0.6) node[midway, above] {\small sum};
  \begin{scope}[xshift=6.4cm]
    \draw[->] (-0.2, 0) -- (4.3, 0) node[right] {$x$};
    \draw[->] (0, -0.5) -- (0, 2.2) node[above] {$f(x)$};
    \draw (2.1, 0.08) -- (2.1, -0.08) node[below] {\small $x_1$};
    \draw[very thick, domain=0.1:4.1, samples=180]
      plot (\x, {0.48*(
        8/9*cos(75*(\x-2.1)) +
        7/9*cos(150*(\x-2.1)) +
        6/9*cos(225*(\x-2.1)) +
        5/9*cos(300*(\x-2.1)) +
        4/9*cos(375*(\x-2.1)) +
        3/9*cos(450*(\x-2.1)) +
        2/9*cos(525*(\x-2.1)) +
        1/9*cos(600*(\x-2.1))
      )});
  \end{scope}
\end{tikzpicture}
```

In our example we can build up $\psi(x)$ in terms of an infinite number of complex waves $e^{ipx/\hbar}$ each with weight $\tilde{\psi}(p)$. As we add more waves with distinct momentum $p$ and wavenumber $k$, we inherently get a smaller uncertainty for $x$ and a larger one for $p$.

$$
\psi(x) = \frac{1}{\sqrt{2\pi\hbar}} \, \int_{-\infty}^{+\infty} dp \, \tilde{\psi}(p)\, e^{ipx / \hbar}\\
\psi(x) = \frac{1}{\sqrt{2\pi}} \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k)\, e^{ikx}\\
$$

If we look back at our previous examples, and we take the Fourier transform, then plot the probability density of the wavenumber $k$ (momentum), we can see that the sharp peak gives us a flat constant line. This is because we used so many different momenta to build up this peak, resulting in the loss of certainty. In other words $p \sim \text{unknown}, \Delta p \sim \text{large}$.

```tikz
\begin{tikzpicture}
  \draw[->] (-3.3, 3.4) -- (3.4, 3.4) node[right] {$x$};
  \draw[->] (0, 3.1) -- (0, 5.7) node[above] {$\mathrm{Re}(\psi(x))$};
  \draw (1.6, 3.48) -- (1.6, 3.32) node[below] {$x_1$};
  \draw[very thick] (-3.05, 3.4) -- (1.3, 3.4)
    .. controls (1.48, 3.4) and (1.54, 3.8) .. (1.6, 5.3)
    .. controls (1.66, 3.8) and (1.72, 3.4) .. (1.9, 3.4)
    -- (3.05, 3.4);
  \draw[->] (-3.3, 0) -- (3.4, 0) node[right] {$k$};
  \draw[->] (0, -0.3) -- (0, 2.3) node[above] {$\mathrm{P}(k)$};
  \draw[very thick] (-3.05, 1.2) -- (3.05, 1.2);
  \node[above] at (2.1, 1.25) {\small $\mathrm{P}(k) = \mathrm{const}$};
\end{tikzpicture}
```

If we look, however, at this wavefunction, we can see that it is built up of one exact momentum with the wavenumber of $-k_1$.

```tikz
\begin{tikzpicture}
  \draw[->] (-3.3, 4.2) -- (3.4, 4.2) node[right] {$x$};
  \draw[->] (0, 3.0) -- (0, 5.6) node[above] {$\mathrm{Re}(\psi(x))$};
  \node at (2.4, 5.45) {$\psi(x) = e^{-ik_1 x}$};
  \draw[very thick, domain=-3.05:3.05, samples=120]
    plot (\x, {4.2 + 0.9*cos(180*\x)});
  \draw[->] (-3.3, 0) -- (3.4, 0) node[right] {$k$};
  \draw[->] (0, -0.3) -- (0, 2.3) node[above] {$\mathrm{P}(k)$};
  \draw (-1.6, 0.08) -- (-1.6, -0.08) node[below] {$-k_1$};
  \draw[very thick] (-3.05, 0) -- (-1.9, 0)
    .. controls (-1.72, 0) and (-1.66, 0.4) .. (-1.6, 1.9)
    .. controls (-1.54, 0.4) and (-1.48, 0) .. (-1.3, 0)
    -- (3.05, 0);
\end{tikzpicture}
```

One of the last few topics we have to talk about for this unit is the principle of linearity (or the superposition principle). This principle says that we can express the wave function $\psi(x)$ in terms of a linear combination of two other wave functions $\psi_1(x)$ and $\psi_2(x)$:

$$
\psi(x) = \alpha \psi_1(x) + \beta \psi_2(x)
$$

where $\alpha,\beta \in \mathbb{C}$. This is the core equation which defines the way we perceive the world, which defines why interference occurs and so much more. Take a look at how the probability density would look for such a function.

$$
\left|\psi(x)\right|^2 = \psi^*(x)\psi(x)\\
\left|\psi(x)\right|^2 = (\alpha^* \psi^{*}_{1}(x) + \beta^* \psi^{*}_{2}(x))\cdot(\alpha \psi_1(x) + \beta \psi_2(x))\\
\left|\psi(x)\right|^2 = \alpha^* \alpha \, \psi^{*}_{1}(x) \psi_{1}(x) + \alpha^*\beta\, \psi^{*}_{1}(x) \psi_2(x) + \beta^*\alpha\, \psi^{*}_{2}(x) \psi_1(x)+\beta^*\beta\, \psi^{*}_{2}(x) \psi_2(x)\\
\left|\psi(x)\right|^2 = \left|\alpha \psi_{1}(x)\right|^2 + \left|\beta\psi_{2}(x) \right|^2 + \boxed{ \alpha^*\beta\, \psi^{*}_{1}(x) \psi_2(x) + \beta^*\alpha\, \psi^{*}_{2}(x) \psi_1(x)} \\
$$

You can see that the probability density of the combined function is equal to the probability density of each of the individuals plus the interference term that forms when an object is in a superposition between $\psi_1$ and $\psi_2$.

# Momentum, Uncertainty and Expectations

This section will be about [Lecture 4](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-4/) where we will explore how we represent uncertainty, momentum and expected values in Quantum Mechanics.

Let us start off simple by looking at probability. We know that the expected value $E(X)$ of a random variable $X$ can be defined as $E(X) = \sum x \cdot P(X=x)$. We can extend this to the continuous domain, where we would write $E(X)$ as $E(X) = \int^{x_1}_{x_2} dx \, x \, f(x)$ where $f(x)$ is the probability density function.

In quantum mechanics, we would write the expected value of $\langle \, x \, \rangle$ in terms of the wave function $\psi(x)$ to be as follows.

$$
\langle \, x \, \rangle = \int^{+\infty}_{-\infty} \, dx \, x \, \left| \psi(x) \right|^2 \\
\langle \, x \, \rangle = \int^{+\infty}_{-\infty} \, dx \, x \, \psi^*(x) \psi(x) \\
$$

We now also want to look at variance and standard deviation. From probability we know that the variance $Var(X)$ for a random variable $X$ would be defined as $Var(X) = E(X^2)-E(X)^2$. For quantum mechanics, we would call this 'standard deviation' which sounds counter-intuitive but is the appropriate naming scheme for this example.
It would be defined as $\Delta x^2$ in the following format.

$$
\Delta x^2 = \langle \, x^2 \, \rangle - \langle \, x \, \rangle^2
$$

This is also where we can get the uncertainty $\Delta x$ which they call deviation, but is in fact standard deviation according to the 9231 CIE syllabus. This uncertainty is what is used in the Heisenberg's uncertainty relation $\Delta x\, \Delta p \ge \hbar / 2$.

Now, let us define the expected value for momentum in terms of $x$ and $\psi(x)$. One would expect it to follow the relation below.

$$
\langle \, p \, \rangle = \int_{-\infty}^{+\infty} dx \, p(x) \, \psi^*(x) \psi(x)
$$

But it is not quite possible to define $p(x)$? It is not quite possible, hence we have to choose a different approach.

We can recall that $p=\hbar k$, where $k= 2\pi / \lambda$. Now, let us assume a wavefunction $\psi(x)=e^{ikx}$.
First, take the derivative of that wavefunction with respect to $x$:

$$
\psi(x)=e^{ikx}\\
\frac{\partial}{\partial x} \psi(x)= \frac{\partial}{\partial x} e^{ikx}\\
\frac{\partial}{\partial x} \psi(x)= ik\, e^{ikx}\\
$$

We can see a similarity with the constant that appears in front of the exponent to our momentum $p=\hbar k$.

$$
\frac{\partial}{\partial x} \psi(x)= ik\, e^{ikx}\\
\frac{\hbar}{i}\frac{\partial}{\partial x} \psi(x)=\frac{\hbar}{i} ik\, e^{ikx}\\
\frac{\hbar}{i}\frac{\partial}{\partial x} \psi(x)=\hbar k\, e^{ikx}\\
-i\hbar\frac{\partial}{\partial x} \psi(x)=p\, e^{ikx}\\
$$

We can see that we have _'derived'_ a relation for momentum in terms of derivatives, $\hbar$ and $i$. We can also see that the $e^{ikx}$ term does not change, so we can re-write this further and express the term on the left as an operator.

$$
\boxed{\hat{P} = -i\hbar \frac{\partial}{\partial x}}
$$

This operator $\hat{P}$ can act on functions, transforming them to acquire the momentum $p$.

$$
\hat{P}\,\psi(x) = p\, \psi(x)
$$

There is also another way to approach this, which would result in the same effect using translations and the conservation of momentum, however, I do not feel like that was too relevant to this content.

Let us now rewrite the expected value of $p$ as the following integral.

$$
\langle \, p \, \rangle = \int_{-\infty}^{+\infty} dx \,   \psi^*(x) \hat{P}\, \psi(x)\\
\langle \, p \, \rangle = \int_{-\infty}^{+\infty} dx \, \psi^*(x)  \left( -i\hbar \frac{\partial}{\partial x} \psi(x) \right)\\
\langle \, p \, \rangle = -i\hbar \int_{-\infty}^{+\infty} dx \, \psi^*(x) \frac{\partial \psi(x)}{\partial x} \\
$$

# Problem Set 2

I will now start solving [Problem Set 2](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/919e31974c4feb023ce3532b64870f37_MIT8_04S13_ps2.pdf), documenting my answers here.

## Question 1

To be honest, I have no clue what phase or group velocity is currently. I will do some more reading on this later (using provided materials), meanwhile attempting other questions.

## Question 2

Let $s$ be the number of spots shown by a 12-sided die thrown at random.

### (a): Expected Value

Find the expected value $\langle \, s \, \rangle$ for a single die.

We can construct a simple sample space diagram to map out the possible arrangements.

| $s$      |       1        |       2        |       3        | ... |       12       |
| :------- | :------------: | :------------: | :------------: | :-: | :------------: |
| $P(S=s)$ | $\frac{1}{12}$ | $\frac{1}{12}$ | $\frac{1}{12}$ | ... | $\frac{1}{12}$ |

Using this table we can see that the expected value would be as following.

$$
\begin{aligned}
\langle \, s \, \rangle &= \frac{1}{12} \, 1 + \frac{1}{12} \, 2 + \frac{1}{12} \, 3 + \ldots + \frac{1}{12} \, 12\\
 &= \frac{1}{12} \, \left( 1 + 2 + 3 + \ldots + 12 \right)\\
 &= \frac{1}{12} \,  \sum_{r=1}^{12} r\\
 &= \frac{1}{12} \,  \frac{12}{2} \, (12 + 1) \\
\langle \, s \, \rangle &= \frac{13}{2} = \boxed{6.5}
\end{aligned}
$$

### (b): Finding standard deviation

Let us find the standard deviation $\Delta s$. We know that $\Delta s^2$ can be defined as $\Delta s^2 = \langle \, s^2 \, \rangle - \langle \, s \, \rangle^2$. We can use the same method to find $\langle \, s^2 \, \rangle$.

$$
\begin{aligned}
\Delta s^2 &= \langle \, s^2 \, \rangle - \langle \, s \, \rangle^2\\
 &= \frac{1}{12} \left(1^2 + 2^2 + 3^2 + \ldots + 12^2\right) - (6.5)^2\\
 &= \frac{1}{12} \sum_{r=1}^{12} r^2 - (6.5)^2\\
 &= \frac{1}{12} \frac{12}{6}\,(12+1)\,(12\cdot 2 - 1) - (6.5)^2\\
 &= \frac{1}{12} \frac{12}{6}\,(12+1)\,(12\cdot 2 + 1) - (6.5)^2\\
\Delta s^2 &=\boxed{ 11.92}
\end{aligned}
$$

Then, we take the square root of the variance to find standard deviation (uncertainty):

$$
\Delta s = \sqrt{11.92}\\
\Delta s= 3.45
$$

### (c): Two dice

We are now asked to find $\langle \, s \, \rangle $ and $\Delta s$ when we throw two dice. I found an efficient way to solve this problem using probability generating functions (PGFs), which is not explicitly covered on the syllabus but remains from my 9231 CIE Further Statistics knowledge.

We can define a new variable $X$ to be the sum of the two random dice throws as $X=S+S$. The probability generating function $G_X(t)$ would be defined as $G_X(t) = G_S(t) \cdot G_S(t)$. Then, we can use $G_X(t)$ and its derivatives to find both $E(X)$ and $Var(X)$ which would correlate to the expected value and the square of uncertainty.
From the sample space diagram we can work out that $G_S(t)$ is defined as:

$$
G_S(t) = \frac{1}{12} t^1 + \frac{1}{12} t^2 +\frac{1}{12} t^3 + \ldots + \frac{1}{12} t^{12}\\
G_S(t) = \frac{1}{12} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right) \\
$$

Since $G_X(t)$ is defined as $G_S(t) \cdot G_S(t)$, we can square $G_S(t)$ to acquire the final function.

$$
G_X(t) = G_S(t) \cdot G_S(t)\\
G_X(t) = \frac{1}{12} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right) \cdot \frac{1}{12} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)\\
G_X(t) = \frac{1}{144} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)^2\\
$$

We also know that $E(X)$ and $Var(X)$ can be defined as shown below.

$$
\boxed{E(X) = G^{\prime}_X(1)} \qquad \boxed{Var(X) = G^{\prime\prime}_X(1)+G^{\prime}(1)-(G^{\prime}_X(1))^2}
$$

Therefore, we take the derivative of $G_X(t)$ and find the value when $t=1$.

$$
G_X(t) = \frac{1}{144} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)^2\\
G^{\prime}_X(t) = \frac{1}{144} \cdot 2 \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)\, \frac{d}{dt}\left[t^1 + t^2 + t^3 + \ldots + t^{12} \right]\\
G^{\prime}_X(t) = \frac{1}{72} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)\, \left(1t^0 + 2t^1 + 3t^2 + \ldots + 12t^{11} \right)\\
\text{Substitute $t=1$}~\\
G^{\prime}_X(1) = \frac{1}{72} \, \left(1^1 + 1^2 + 1^3 + \ldots + 1^{12} \right)\, \left(1(1)^0 + 2(1)^1 + 3(1)^2 + \ldots + 12(1)^{11} \right)\\
G^{\prime}_X(1) = \frac{1}{72} \, \left(12 \right)\, \left(\sum_{r=1}^{12} r \right)\\
G^{\prime}_X(1) = \frac{1}{72} \, \left(12 \right)\, \left(\frac{12}{2} 13 \right)\\
G^{\prime}_X(1) = 13
$$

Then, find the second derivative:

$$
G^{\prime}_X(t) = \frac{1}{72} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)\, \left(1t^0 + 2t^1 + 3t^2 + \ldots + 12t^{11} \right)\\
G^{\prime\prime}_X(t) = \frac{1}{72} \left[ \frac{d}{dt}\left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)\, \left(1t^0 + 2t^1 + 3t^2 + \ldots + 12t^{11} \right) + \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)\, \frac{d}{dt}\left(1t^0 + 2t^1 + 3t^2 + \ldots + 12t^{11} \right) \right]\\
G^{\prime\prime}_X(t) = \frac{1}{72} \left[ \left(1t^0 + 2t^1 + 3t^2 + \ldots + 12t^{11} \right)^2 + \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)\, \left(2t^0 + 6t^1 + \ldots + 12\cdot 11t^{10} \right) \right]\\
\text{Substitute $t=1$}~\\
G^{\prime\prime}_X(1) = \frac{1}{72} \left[ \left(1(1)^0 + 2(1)^1 + 3(1)^2 + \ldots + 12(1)^{11} \right)^2 + \left((1)^1 + (1)^2 + (1)^3 + \ldots + (1)^{12} \right)\, \left(2(1)^0 + 6(1)^1 + \ldots + 12\cdot 11(1)^{10} \right) \right]\\
G^{\prime\prime}_X(1) = \frac{1}{72} \left[ \left(\frac{12}{2} 13 \right)^2 + \left(12 \right)\, \left(572 \right) \right]\\
G^{\prime\prime}_X(1) = 179.83
$$

Substitute back into our equation for expected value,

$$
E(X) = G^{\prime}_X(1) = 13
$$

and the variance,

$$
Var(X) = G^{\prime\prime}_X(1)+G^{\prime}(1)-(G^{\prime}_X(1))^2\\
Var(X) = 179.83+13-(13)^2\\
Var(X) = 23.83
$$

Hence, $\boxed{\langle \, s \, \rangle = 13}$ and $\boxed{\Delta s = 4.88}$.

## Question 3

Assume 1D conditions for this question.

### (a): Dimensions of psi(x)

If we have a wavefunction $\psi(x)$, what are its dimensions?

We can recall the following statement.

$$
\int_{-\infty}^{+\infty}dx\,\left|\psi(x)\right|^2 = 1
$$

We know that the total probability should sum to $1$, dimensionless. We also know that $dx$ has units $L$, meaning that $\left|\psi(x)\right|^2$ should have the units of $L^{-1}$. After taking the square root, we can see that the dimensions of $\psi(x)$ are $\boxed{L^{-1/2}}$.

### (b): Dimension of psi-tilde(k)

Now, let us look at the dimensions of $\tilde{\psi}(k)$. From the Fourier transform, we can write $\tilde{\psi}(k)$ in the following way.

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dx\, \psi(x)\, e^{-ikx}\\
$$

We know that $dx$ has units of $L$ and $\psi(x)$ has units $L^{-1/2}$, whereas $e^{-ikx}$ is dimensionless. Combining the three, we get $L^{1/2}$.

## Question 4

We are given the forward and inverse Fourier transform of the function $f(x)$:

$$
f(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dk\,\tilde{f}(k)\,e^{ikx} \qquad \tilde{f}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx\,f(x)\,e^{-ikx}
$$

As well as the expectation value for the powers of the momentum operator:

$$
\langle \, (\hat{p})^n \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)(\hat{p})^n\psi(x)
$$

where

$$
\hat{p} = -i\hbar \frac{\partial}{\partial x}
$$

### (a): Expectation value of momentum operator

Show that

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk\,\left|\tilde{\psi}(k)\right|^2\,\hbar k
$$

This question took a while to figure out, and I required a few hints. I got there in the end using my own logic however. We first start off with the definition given for $\langle \, \hat{p}^n \, \rangle$ where $n=1$.

$$
\langle \, (\hat{p})^1 \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\hat{p}\,\psi(x)
$$

Then, expand the operator itself.

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( -i\hbar \frac{\partial}{\partial x}\left[\psi(x)\right] \right)
$$

Recall that we can express $\psi(x)$ using a Fourier transform in terms of $\tilde{\psi}(k)$.

$$
\psi(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dk\, \tilde{\psi}(k) e^{ikx}
$$

We can then substitute $\psi(x)$ into the integral from before.

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( -i\hbar \frac{\partial}{\partial x}\left[\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dk\, \tilde{\psi}(k) e^{ikx}\right] \right)
$$

We can then bring the $\partial_x$ into the integral to give us the following.

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( \frac{-i\hbar}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dk\, \tilde{\psi}(k) \frac{\partial}{\partial x} \left[ e^{ikx}\right] \right)\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( \frac{-i\hbar}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dk\, \tilde{\psi}(k) \, ik \, e^{ikx} \right)\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( \frac{\hbar}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dk\, \tilde{\psi}(k) \, k \, e^{ikx} \right)\\
$$

I would consider the following part to be the trickiest to see, but we can swap the integration order because everything is not stupid, continuous and normalisable. The magic of this whole moving is that $e^{ikx}$ term can belong to practically any of the two integrals, so it can be mixed and matched.

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx \, \psi^*(x) \, \left( \frac{\hbar}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, k \, e^{ikx} \right)\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, k \left(  \, \frac{\hbar}{\sqrt{2\pi}}  \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, e^{ikx} \right)\\
$$

We can now also see that we can take out a complex conjugate from the second integral, which would simplify it to the following relation.

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, k \left(  \, \frac{\hbar}{\sqrt{2\pi}}  \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx} \right)^*\\
$$

Aha! The integral on the right is now just an inverse Fourier transform, giving us $\tilde{\psi}(k)$!

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, k \left(  \, \frac{\hbar}{\sqrt{2\pi}}  \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx} \right)^*\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, k \left(\hbar \tilde{\psi}(k) \right)^*\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, \hbar k \, \tilde{\psi^*}(k)\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \left|\tilde{\psi}(k) \right|^2 \, \hbar k
$$

### (b): Power of two

We now need to show

$$
\langle \, \hat{p}^2 \, \rangle = \int_{-\infty}^{+\infty}dk\,\left|\tilde{\psi}(k)\right|^2\,(\hbar k)^2
$$

This follows the exact same pattern, so I will just list all the steps in a single block. Additionally, assume that all integrals have limits $[-\infty, +\infty]$.

$$
\begin{aligned}
\langle \, \hat{p}^2 \, \rangle &= \int dx \, \psi^*(x)\, \hat{p}^2\, \psi(x)\\
&= \int dx \, \psi^*(x) \, \left((-i\hbar)^2 \frac{\partial^2}{\partial x^2}\, \psi(x) \right)\\
&= \int dx \, \psi^*(x) \, \left(-\hbar^2 \frac{\partial^2}{\partial x^2}\, \frac{1}{\sqrt{2\pi}} \int dk \, \tilde{\psi}(k) e^{ikx}\right) \\
&= \int dx \, \psi^*(x) \, \left(-\hbar^2 \,\frac{1}{\sqrt{2\pi}} \int dk \, \tilde{\psi}(k) \frac{\partial^2}{\partial x^2} \left[e^{ikx}\right]\right) \\
&= \int dx \, \psi^*(x) \, \left(-\hbar^2 \,\frac{1}{\sqrt{2\pi}} \int dk \, \tilde{\psi}(k)\, (ik)^2\, e^{ikx}\right) \\
&= \int dx \, \psi^*(x) \, \left(\hbar^2 \,\frac{1}{\sqrt{2\pi}} \int dk \, \tilde{\psi}(k)\, k^2\, e^{ikx}\right) \\
&= \int dk \, \tilde{\psi}(k) \, \hbar^2 k^2 \left( \frac{1}{\sqrt{2\pi}} \int dx \, \psi^*(x) e^{ikx}\right) \\
&= \int dk \, \tilde{\psi}(k) \, (\hbar k)^2\ \left( \frac{1}{\sqrt{2\pi}} \int dx \, \psi(x) e^{-ikx} \right)^* \\
&= \int dk \, \tilde{\psi}(k) \, (\hbar k)^2\ \tilde{\psi^*}(k) \\
\langle \, \hat{p}^2 \, \rangle &= \int dk \, \left| \tilde{\psi}(k) \right|^2 \, (\hbar k)^2
\end{aligned}
$$

### (c): General formula

Now, we have to show that

$$
\langle \, f(\hat{p}) \, \rangle = \int_{-\infty}^{+\infty} dk \left|\tilde{\psi}(k)\right|^2 f(\hbar k)
$$

We may try to use our previous method one-to-one, but once we get to expanding $\psi(x)$ we will quickly realise that we are not able to pull out the $\partial_x$ out of the function.

Hence, we have to go back to our trusty old friend, Taylor Series. More particularly, we will use the Maclaurin series since the function $f(\hat{p})$ is centered around zero. For our simplicity we will also define a set of constants, where $c_r = f^{(r)}(0)/r!$

$$
f(x) \approx f(0) + \frac{f^{\prime}(0)\, x}{1} + \frac{f^{\prime\prime}(0)\, x^2}{4} + \ldots\\
f(x) = \sum_{r=0}^{\infty} \frac{f^{(r)}(0)\, x^r}{r!}\\
f(x) = \sum_{r=0}^{\infty} c_r x^r
$$

Applying this to our function we get the following

$$
f(\hat{p}) = \sum_{r=0}^{\infty} c_r \hat{p}^r
$$

Let us start the derivation, then.

$$
\langle \, f(\hat{p}) \, \rangle = \langle \, \sum_{r=0}^{\infty} c_r \hat{p}^r \, \rangle
$$

We also know that, generally speaking, $E(A+B)=E(A)+E(B)$ due to the linearity of integrals. Hence, we can rewrite in the following way, taking the summation outside of the definition.

$$
\langle \, \sum_{r=0}^{\infty} c_r \hat{p}^r \, \rangle = \sum_{r=0}^{\infty} \langle \, c_r \hat{p}^r \, \rangle = \langle \, f(\hat{p}) \, \rangle
$$

Now, we proceed using the same methodology.

$$
\sum_{r=0}^{\infty} \langle \, c_r \hat{p}^r \, \rangle = \sum_{r=0}^{\infty} \int_{-\infty}^{+\infty} dx \, \psi^*(x) (c_r \hat{p}^r) \psi(x)\\
\sum_{r=0}^{\infty} \langle \, c_r \hat{p}^r \, \rangle = \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, \hat{p}^r \, \psi(x)
$$

We were able to pull out $c_r$ because it is a constant. Now expand $\psi(x)$.

$$
\langle \, f(\hat{p}) \, \rangle = \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, \hat{p}^r \, \psi(x)\\
\langle \, f(\hat{p}) \, \rangle = \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (-i\hbar \frac{\partial}{\partial x})^r \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) e^{ikx}\\
\langle \, f(\hat{p}) \, \rangle = \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (-i\hbar)^r  \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \frac{\partial^r}{\partial x^r} e^{ikx}
$$

We can then take the $r$-th derivative of $e^{ikx}$ which is, luckily, simple.

$$
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (-i\hbar)^r  \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \frac{\partial^r}{\partial x^r} e^{ikx}\\
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (-i\hbar)^r  \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) (ik)^r e^{ikx}\\
$$

We also know that $(-i)^r \cdot (i)^r = (-i\cdot i)^r = (-i^2)^r$ which is always equal to $1$.

$$
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (\hbar)^r  \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) k^r e^{ikx}\\
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, (\hbar k)^r  \, \int_{-\infty}^{+\infty} dx \, \psi^*(x) e^{ikx}\\
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, (\hbar k)^r  \left[ \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi(x) e^{-ikx} \right]^*\\
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, (\hbar k)^r  \tilde{\psi}^*(k)\\
$$

We can now bring the sum back into the integral, which should also be allowed under normal conditions.

$$
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, (\hbar k)^r  \tilde{\psi}^*(k)\\
\langle \, f(\hat{p}) \, \rangle= \int_{-\infty}^{+\infty} dk \, \left|\tilde{\psi}(k)\right|^2 \, \sum_{r=0}^{\infty} c_r (\hbar k)^r   \\
$$

We can recognise that the last term resembles a Maclaurin series for the same function with input $f(\hbar k)$.

$$
\langle \, f(\hat{p}) \, \rangle= \int_{-\infty}^{+\infty} dk \, \left|\tilde{\psi}(k)\right|^2 \, \sum_{r=0}^{\infty} c_r (\hbar k)^r   \\
\langle \, f(\hat{p}) \, \rangle= \int_{-\infty}^{+\infty} dk \, \left|\tilde{\psi}(k)\right|^2 \, f(\hbar k)   \\
$$
