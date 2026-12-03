---
title: Wave Function
order: 2
---

# Wave Function

[Lecture 3](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-3/) introduces a new concept that connects a lot of the quantum physics together, such as the wave function.

But before we go into the new content, let us revise what we already know -- the de Broglie relations. We know that $\lambda = \frac{h}{p}$ and that $E=h\nu$, but now we can re-write them in a better fashion in terms of $\hbar = \frac{h}{2\pi}$.
We know that $w=2\pi\nu$, hence we can say that $E=\frac{h}{2\pi} \cdot 2\pi\nu = \hbar w$. Also, recall that the wavenumber $k$ is defined as $k=\frac{\lambda}{2\pi}$, hence we can rewrite momentum as $p=\frac{h}{2\pi}\frac{2\pi}{\lambda} = \hbar k$.
We have basically defined our energy and momentum in terms of angular velocity $w$, wavenumber $k$ and the reduced Planck's constant $\hbar$. Now back onto the wave function.

In classical mechanics, we can describe any system in terms of the position $x$ and momentum $p$. Now, both of those quantities are encoded into the so-called wave function $\psi(x)$. This wave function is a complex function, which should be continuous, normalisable and single-valued.

The wave function may seem daunting, but actually works on a very simple principle. It accepts a position argument $x$, which tells us how likely it is to locate the particle at said position.
This is achieved using probability density. It is said that $\left|\psi(x)\right|^2$ gives us the probability density at a particular point in space, and $\mathbb{P}(x, dx)=\left|\psi(x)\right|^2dx$ gives us the probability to find the particle in a tiny strip $dx$.
The notation used for probability would be $\mathbb{P}(x,dx)$, where we have two parameters, and $\mathbb{P}(x)$ for probability density where we have only one.

Let's also now recap what it means to take the norm squared of a complex number. We can say that for a complex number $z=a+bi$, where $i=\sqrt{-1}$ and $a,b\in \mathbb{R}$, norm squared will mean to take the magnitude of $z^2=(a+bi)^2=a^2-b^2+2abi$.

This is equivalent to $|a^2-b^2+2abi|=\sqrt{(a^2-b^2)^2+(2ab)^2}$, which simplifies nicely to $|z^2| = \sqrt{(a^2-b^2)^2} = a^2-b^2$. However, the same result can be achieved using complex conjugation: $|z^2| = z^*z$ where $z^* = a-bi$.

Going back to probability, we can also say that the probability to find a particle between $x_1$ and $x_2$ can be given by $\int_{x_1}^{x_2}dx\,\left|\psi(x)\right|^2 = \int_{x_1}^{x_2}dx\,\psi(x)^*\psi(x)$. However, it is important to remember to normalise the wave function, so that $\int_{\text{All}}dx\,\left|\psi\right|^2=1$.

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

Let us start off simple by looking at probability. We know that the expected value $E(X)$ of a random variable $X$ can be defined as $E(X) = \sum x \cdot P(X=x)$. We can extend this to the continous domain, where we would write $E(X)$ as $E(X) = \int^{x_1}_{x_2} dx \, x \, f(x)$ where $f(x)$ is the probability density function.

In quantum mechanics, we would write the expected value of $\langle \, x \, \rangle$ in terms of the wave function $\psi(x)$ to be as follows.

$$
\langle \, x \, \rangle = \int^{+\infty}_{-\infty} \, dx \, x \, \left| \psi(x) \right|^2 \\
\langle \, x \, \rangle = \int^{+\infty}_{-\infty} \, dx \, x \, \psi(x)^* \psi(x) \\
$$

We now also want to look at variance and standard deviation. From probability we know that the variance $Var(X)$ for a random variable $X$ would be defined as $Var(X) = E(X^2)-E(X)$. For quantum mechanics, we would call this 'standard deviation' which sounds counter-intuitive but is the appropriate naming scheme for this example.
It would be defined as $\Delta x^2$ in the following format.

$$
\Delta x^2 = \langle \, x^2 \, \rangle - \langle \, x \, \rangle^2
$$

This is also where we can get the uncertainty $\Delta x$ which they call deviation, but is in fact standard deviation according to the 9231 CIE syllabus. This uncertainty is what is used in the Heisenberg's uncertainty relation $\Delta x\, \Delta p \ge \hbar / 2$.

Now, let us define the expected value for momentum in terms of $x$ and $\psi(x)$. One would expect it to follow the relation below.

$$
\langle \, p \, \rangle = \int_{-\infty}^{+\infty} dx \, p(x) \, \psi(x)^* \psi(x)
$$

But it is not quite possible to define $p(x)$? It is not quite possible, hence we have to choose a different approach.

We can recall that $p=\hbar k$, where $k= 2\pi / \lambda$. Now, let us assume a wavefunction $\psi(x)=e^{ikx}$.
First, take the derivative of that wavefunction with respect to $x$:

$$
\psi(x)=e^{ikx}\\
\frac{\partial}{\partial x} \psi(x)= \frac{\partial}{\partial x} e^{ikx}\\
\frac{\partial}{\partial x} \psi(x)= ik\, e^{ikx}\\
$$

We can see a similarity with the constant that appears infront of the exponent to our momentum $p=\hbar k$.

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
\langle \, p \, \rangle = \int_{-\infty}^{+\infty} dx \,   \psi(x)^* \hat{P}\, \psi(x)\\
\langle \, p \, \rangle = \int_{-\infty}^{+\infty} dx \, \psi(x)^*  \left( -i\hbar \frac{\partial}{\partial x} \psi(x) \right)\\
\langle \, p \, \rangle = -i\hbar \int_{-\infty}^{+\infty} dx \, \psi(x)^* \frac{\partial \psi(x)}{\partial x} \\
$$
