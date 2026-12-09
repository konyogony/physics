---
title: Wave Function
order: 2
---

# Wave Function

[Lecture 3](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-3/) introduces a new concept that connects a lot of quantum physics together, such as the wave function.

But before we go into the new content, let us revise what we already know -- the de Broglie relations. We know that $\lambda = \frac{h}{p}$ and that $E=h\nu$, but now we can rewrite them in a better fashion in terms of $\hbar = \frac{h}{2\pi}$.
We know that $w=2\pi\nu$, hence we can say that $E=\frac{h}{2\pi} \cdot 2\pi\nu = \hbar w$. Also, recall that the wavenumber $k$ is defined as $k=\frac{2\pi}{\lambda}$, hence we can rewrite momentum as $p=\frac{h}{2\pi}\frac{2\pi}{\lambda} = \hbar k$.
We have basically defined our energy and momentum in terms of angular velocity $w$, wavenumber $k$, and the reduced Planck's constant $\hbar$. Now back onto the wave function.

In classical mechanics, we can describe any system in terms of the position $x$ and momentum $p$. Now, both of those quantities are encoded into the so-called wave function $\psi(x)$. This wave function is a complex function, which should be continuous, normalisable, and single-valued.

The wave function may seem daunting, but actually works on a very simple principle. It accepts a position argument $x$, which tells us how likely it is to locate the particle at said position.
This is achieved using probability density. It is said that $\left|\psi(x)\right|^2$ gives us the probability density at a particular point in space, and $\mathbb{P}(x, dx)=\left|\psi(x)\right|^2dx$ gives us the probability to find the particle in a tiny strip $dx$.
The notation used for probability would be $\mathbb{P}(x,dx)$, where we have two parameters, and $\mathbb{P}(x)$ for probability density where we have only one.

Let's also now recap what it means to take the norm squared of a complex number. We can say that for a complex number $z=a+bi$, where $i=\sqrt{-1}$ and $a,b\in \mathbb{R}$, norm squared will mean to take the magnitude of $z^2=(a+bi)^2=a^2-b^2+2abi$.

This is equivalent to $|a^2-b^2+2abi|=\sqrt{(a^2-b^2)^2+(2ab)^2}$, which simplifies nicely to $|z^2| = \sqrt{(a^2+b^2)^2} = a^2+b^2$. However, the same result can be achieved using complex conjugation: $|z^2| = z^*z$ where $z^* = a-bi$.

Going back to probability, we can also say that the probability to find a particle between $x_1$ and $x_2$ can be given by $\int_{x_1}^{x_2}dx\,\left|\psi(x)\right|^2 = \int_{x_1}^{x_2}dx\,\psi^*(x)\psi(x)$. However, it is important to remember to normalise the wave function, so that $\int_{\text{All}}dx\,\left|\psi\right|^2=1$.

Here are some examples of the wave functions we may encounter. We will plot the real part of $\psi$ against $x$, followed by the probability density $\mathbb{P}(x)$.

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

So all these graphs tell us about the particle's position. What about its momentum? Recall that $p=\hbar k$. This means that we can find the momentum of a particle only when we have a definite wavelength $\lambda$, or a definite wavenumber $k$.

We can approach this using Fourier series. Let $\tilde{\psi}(p)$ be the wavefunction that says how likely we are to find the momentum $p_1$ at the point $p_1$. This would work the same way as position, where $\left|\tilde{\psi}(p)\right|^2$ would give the probability density of momentum.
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

In our example, we can build up $\psi(x)$ in terms of an infinite number of complex waves $e^{ipx/\hbar}$, each with weight $\tilde{\psi}(p)$. As we add more waves with distinct momentum $p$ and wavenumber $k$, we inherently get a smaller uncertainty for $x$ and a larger one for $p$.

$$
\psi(x) = \frac{1}{\sqrt{2\pi\hbar}} \, \int_{-\infty}^{+\infty} dp \, \tilde{\psi}(p)\, e^{ipx / \hbar}\\
\psi(x) = \frac{1}{\sqrt{2\pi}} \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k)\, e^{ikx}\\
$$

If we look back at our previous examples and take the Fourier transform, then plot the probability density of the wavenumber $k$ (momentum), we can see that the sharp peak gives us a flat constant line. This is because we used so many different momenta to build up this peak, resulting in the loss of certainty. In other words, $p \sim \text{unknown}, \Delta p \sim \text{large}$.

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

where $\alpha,\beta \in \mathbb{C}$. This is the core equation which defines the way we perceive the world, which defines why interference occurs, and so much more. Take a look at how the probability density would look for such a function:

$$
\left|\psi(x)\right|^2 = \psi^*(x)\psi(x)\\
\left|\psi(x)\right|^2 = (\alpha^* \psi^{*}_{1}(x) + \beta^* \psi^{*}_{2}(x))\cdot(\alpha \psi_1(x) + \beta \psi_2(x))\\
\left|\psi(x)\right|^2 = \alpha^* \alpha \, \psi^{*}_{1}(x) \psi_{1}(x) + \alpha^*\beta\, \psi^{*}_{1}(x) \psi_2(x) + \beta^*\alpha\, \psi^{*}_{2}(x) \psi_1(x)+\beta^*\beta\, \psi^{*}_{2}(x) \psi_2(x)\\
\left|\psi(x)\right|^2 = \left|\alpha \psi_{1}(x)\right|^2 + \left|\beta\psi_{2}(x) \right|^2 + \boxed{ \alpha^*\beta\, \psi^{*}_{1}(x) \psi_2(x) + \beta^*\alpha\, \psi^{*}_{2}(x) \psi_1(x)} \\
$$

You can see that the probability density of the combined function is equal to the probability density of each of the individuals plus the interference term that forms when an object is in a superposition between $\psi_1$ and $\psi_2$.

# Momentum, Uncertainty and Expectations

This section will be about [Lecture 4](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-4/) where we will explore how we represent uncertainty, momentum, and expected values in quantum mechanics.

Let us start off simple by looking at probability. We know that the expected value $E(X)$ of a random variable $X$ can be defined as $E(X) = \sum x \cdot P(X=x)$. We can extend this to the continuous domain, where we would write $E(X)$ as $E(X) = \int^{x_1}_{x_2} dx \, x \, f(x)$, where $f(x)$ is the probability density function.

In quantum mechanics, we would write the expected value of $\langle \, x \, \rangle$ in terms of the wave function $\psi(x)$ to be as follows:

$$
\langle \, x \, \rangle = \int^{+\infty}_{-\infty} \, dx \, x \, \left| \psi(x) \right|^2 \\
\langle \, x \, \rangle = \int^{+\infty}_{-\infty} \, dx \, x \, \psi^*(x) \psi(x) \\
$$

We now also want to look at variance and standard deviation. From probability, we know that the variance $Var(X)$ for a random variable $X$ would be defined as $Var(X) = E(X^2)-E(X)^2$. In quantum mechanics, we would call this "standard deviation", which sounds counter-intuitive but is the appropriate naming scheme for this example.
It would be defined as $\Delta x^2$ in the following format:

$$
\Delta x^2 = \langle \, x^2 \, \rangle - \langle \, x \, \rangle^2
$$

This is also where we can get the uncertainty $\Delta x$, which they call deviation, but is in fact the standard deviation according to the 9231 CIE syllabus. This uncertainty is what is used in Heisenberg's uncertainty relation $\Delta x\, \Delta p \ge \hbar / 2$.

Now, let us define the expected value for momentum in terms of $x$ and $\psi(x)$. One would expect it to follow the relation below:

$$
\langle \, p \, \rangle = \int_{-\infty}^{+\infty} dx \, p(x) \, \psi^*(x) \psi(x)
$$

But is it possible to define $p(x)$? It is not quite possible, hence we have to choose a different approach.

We can recall that $p=\hbar k$, where $k= 2\pi / \lambda$. Now, let us assume a wavefunction $\psi(x)=e^{ikx}$.
First, take the derivative of that wavefunction with respect to $x$:

$$
\psi(x)=e^{ikx}\\
\frac{\partial}{\partial x} \psi(x)= \frac{\partial}{\partial x} e^{ikx}\\
\frac{\partial}{\partial x} \psi(x)= ik\, e^{ikx}\\
$$

We can see a similarity between the constant that appears in front of the exponent and our momentum $p=\hbar k$:

$$
\frac{\partial}{\partial x} \psi(x)= ik\, e^{ikx}\\
\frac{\hbar}{i}\frac{\partial}{\partial x} \psi(x)=\frac{\hbar}{i} ik\, e^{ikx}\\
\frac{\hbar}{i}\frac{\partial}{\partial x} \psi(x)=\hbar k\, e^{ikx}\\
-i\hbar\frac{\partial}{\partial x} \psi(x)=p\, e^{ikx}\\
$$

We can see that we have _"derived"_ a relation for momentum in terms of derivatives, $\hbar$, and $i$. We can also see that the $e^{ikx}$ term does not change, so we can rewrite this further and express the term on the left as an operator:

$$
\boxed{\hat{P} = -i\hbar \frac{\partial}{\partial x}}
$$

This operator $\hat{P}$ can act on functions, transforming them to acquire the momentum $p$:

$$
\hat{P}\,\psi(x) = p\, \psi(x)
$$

There is also another way to approach this, which would result in the same effect using translations and the conservation of momentum; however, I do not feel like that was too relevant to this content.

Let us now rewrite the expected value of $p$ as the following integral:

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

We can construct a simple sample space diagram to map out the possible arrangements:

| $s$      |       1        |       2        |       3        | ... |       12       |
| :------- | :------------: | :------------: | :------------: | :-: | :------------: |
| $P(S=s)$ | $\frac{1}{12}$ | $\frac{1}{12}$ | $\frac{1}{12}$ | ... | $\frac{1}{12}$ |

Using this table, we can see that the expected value would be as follows:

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

Let us find the standard deviation $\Delta s$. We know that $\Delta s^2$ can be defined as $\Delta s^2 = \langle \, s^2 \, \rangle - \langle \, s \, \rangle^2$. We can use the same method to find $\langle \, s^2 \, \rangle$:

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

Then, we take the square root of the variance to find the standard deviation (uncertainty):

$$
\Delta s = \sqrt{11.92}\\
\Delta s= 3.45
$$

### (c): Two dice

We are now asked to find $\langle \, s \, \rangle $ and $\Delta s$ when we throw two dice. I found an efficient way to solve this problem using probability generating functions (PGFs), which is not explicitly covered on the syllabus but remains from my 9231 CIE Further Statistics knowledge.

We can define a new variable $X$ to be the sum of the two random dice throws as $X=S+S$. The probability generating function $G_X(t)$ would be defined as $G_X(t) = G_S(t) \cdot G_S(t)$. Then, we can use $G_X(t)$ and its derivatives to find both $E(X)$ and $Var(X)$, which would correlate to the expected value and the square of uncertainty.
From the sample space diagram, we can work out that $G_S(t)$ is defined as:

$$
G_S(t) = \frac{1}{12} t^1 + \frac{1}{12} t^2 +\frac{1}{12} t^3 + \ldots + \frac{1}{12} t^{12}\\
G_S(t) = \frac{1}{12} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right) \\
$$

Since $G_X(t)$ is defined as $G_S(t) \cdot G_S(t)$, we can square $G_S(t)$ to acquire the final function:

$$
G_X(t) = G_S(t) \cdot G_S(t)\\
G_X(t) = \frac{1}{12} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right) \cdot \frac{1}{12} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)\\
G_X(t) = \frac{1}{144} \, \left(t^1 + t^2 + t^3 + \ldots + t^{12} \right)^2\\
$$

We also know that $E(X)$ and $Var(X)$ can be defined as shown below:

$$
\boxed{E(X) = G^{\prime}_X(1)} \qquad \boxed{Var(X) = G^{\prime\prime}_X(1)+G^{\prime}(1)-(G^{\prime}_X(1))^2}
$$

Therefore, we take the derivative of $G_X(t)$ and find the value when $t=1$:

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

Substitute back into our equation for the expected value:

$$
E(X) = G^{\prime}_X(1) = 13
$$

and the variance:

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

We can recall the following statement:

$$
\int_{-\infty}^{+\infty}dx\,\left|\psi(x)\right|^2 = 1
$$

We know that the total probability should sum to $1$, which is dimensionless. We also know that $dx$ has units of $L$, meaning that $\left|\psi(x)\right|^2$ should have units of $L^{-1}$. After taking the square root, we can see that the dimensions of $\psi(x)$ are $\boxed{L^{-1/2}}$.

### (b): Dimension of psi-tilde(k)

Now, let us look at the dimensions of $\tilde{\psi}(k)$. From the Fourier transform, we can write $\tilde{\psi}(k)$ in the following way:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dx\, \psi(x)\, e^{-ikx}\\
$$

We know that $dx$ has units of $L$ and $\psi(x)$ has units of $L^{-1/2}$, whereas $e^{-ikx}$ is dimensionless. Combining the three, we get $L^{1/2}$.

## Question 4

We are given the forward and inverse Fourier transforms of the function $f(x)$:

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

This question took a while to figure out, and I required a few hints. I got there in the end using my own logic, however. We first start off with the definition given for $\langle \, \hat{p}^n \, \rangle$ where $n=1$:

$$
\langle \, (\hat{p})^1 \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\hat{p}\,\psi(x)
$$

Then, expand the operator itself:

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( -i\hbar \frac{\partial}{\partial x}\left[\psi(x)\right] \right)
$$

Recall that we can express $\psi(x)$ using a Fourier transform in terms of $\tilde{\psi}(k)$:

$$
\psi(x) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dk\, \tilde{\psi}(k) e^{ikx}
$$

We can then substitute $\psi(x)$ into the integral from before:

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( -i\hbar \frac{\partial}{\partial x}\left[\frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dk\, \tilde{\psi}(k) e^{ikx}\right] \right)
$$

We can then bring the $\partial_x$ into the integral to give us the following:

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( \frac{-i\hbar}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dk\, \tilde{\psi}(k) \frac{\partial}{\partial x} \left[ e^{ikx}\right] \right)\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( \frac{-i\hbar}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dk\, \tilde{\psi}(k) \, ik \, e^{ikx} \right)\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx\,\psi^*(x)\,\left( \frac{\hbar}{\sqrt{2\pi}} \int_{-\infty}^{+\infty}dk\, \tilde{\psi}(k) \, k \, e^{ikx} \right)\\
$$

I would consider the following part to be the trickiest to see, but we can swap the integration order because everything is not stupid, continuous, and normalisable. The magic of this whole step is that the $e^{ikx}$ term can belong to practically either of the two integrals, so it can be mixed and matched:

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dx \, \psi^*(x) \, \left( \frac{\hbar}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, k \, e^{ikx} \right)\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, k \left(  \, \frac{\hbar}{\sqrt{2\pi}}  \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, e^{ikx} \right)\\
$$

We can now also see that we can take out a complex conjugate from the second integral, which would simplify it to the following relation:

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, k \left(  \, \frac{\hbar}{\sqrt{2\pi}}  \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx} \right)^*\\
$$

Aha! The integral on the right is now just an inverse Fourier transform, giving us $\tilde{\psi}(k)$!

$$
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, k \left(  \, \frac{\hbar}{\sqrt{2\pi}}  \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx} \right)^*\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, k \left(\hbar \tilde{\psi}(k) \right)^*\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \tilde{\psi}(k) \, \hbar k \, \tilde{\psi}^*(k)\\
\langle \, \hat{p} \, \rangle = \int_{-\infty}^{+\infty}dk \, \left|\tilde{\psi}(k) \right|^2 \, \hbar k
$$

### (b): Power of two

We now need to show

$$
\langle \, \hat{p}^2 \, \rangle = \int_{-\infty}^{+\infty}dk\,\left|\tilde{\psi}(k)\right|^2\,(\hbar k)^2
$$

This follows the exact same pattern, so I will just list all the steps in a single block. Additionally, assume that all integrals have limits $[-\infty, +\infty]$:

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
&= \int dk \, \tilde{\psi}(k) \, (\hbar k)^2\ \tilde{\psi}^*(k) \\
\langle \, \hat{p}^2 \, \rangle &= \int dk \, \left| \tilde{\psi}(k) \right|^2 \, (\hbar k)^2
\end{aligned}
$$

### (c): General formula

Now, we have to show that

$$
\langle \, f(\hat{p}) \, \rangle = \int_{-\infty}^{+\infty} dk \left|\tilde{\psi}(k)\right|^2 f(\hbar k)
$$

We may try to use our previous method one-to-one, but once we get to expanding $\psi(x)$ we will quickly realise that we are not able to pull the $\partial_x$ out of the function.

Hence, we have to go back to our trusty old friend, the Taylor series. More particularly, we will use the Maclaurin series since the function $f(\hat{p})$ is centered around zero. For our simplicity, we will also define a set of constants, where $c_r = f^{(r)}(0)/r!$:

$$
f(x) \approx f(0) + \frac{f^{\prime}(0)\, x}{1} + \frac{f^{\prime\prime}(0)\, x^2}{2} + \ldots\\
f(x) = \sum_{r=0}^{\infty} \frac{f^{(r)}(0)\, x^r}{r!}\\
f(x) = \sum_{r=0}^{\infty} c_r x^r
$$

Applying this to our function, we get the following:

$$
f(\hat{p}) = \sum_{r=0}^{\infty} c_r \hat{p}^r
$$

Let us start the derivation, then:

$$
\langle \, f(\hat{p}) \, \rangle = \langle \, \sum_{r=0}^{\infty} c_r \hat{p}^r \, \rangle
$$

We also know that, generally speaking, $E(A+B)=E(A)+E(B)$ due to the linearity of integrals. Hence, we can rewrite it in the following way, taking the summation outside of the definition:

$$
\langle \, \sum_{r=0}^{\infty} c_r \hat{p}^r \, \rangle = \sum_{r=0}^{\infty} \langle \, c_r \hat{p}^r \, \rangle = \langle \, f(\hat{p}) \, \rangle
$$

Now, we proceed using the same methodology:

$$
\sum_{r=0}^{\infty} \langle \, c_r \hat{p}^r \, \rangle = \sum_{r=0}^{\infty} \int_{-\infty}^{+\infty} dx \, \psi^*(x) (c_r \hat{p}^r) \psi(x)\\
\sum_{r=0}^{\infty} \langle \, c_r \hat{p}^r \, \rangle = \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, \hat{p}^r \, \psi(x)
$$

We were able to pull out $c_r$ because it is a constant. Now expand $\psi(x)$:

$$
\langle \, f(\hat{p}) \, \rangle = \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, \hat{p}^r \, \psi(x)\\
\langle \, f(\hat{p}) \, \rangle = \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, \left(-i\hbar \frac{\partial}{\partial x}\right)^r \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) e^{ikx}\\
\langle \, f(\hat{p}) \, \rangle = \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (-i\hbar)^r  \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \frac{\partial^r}{\partial x^r} e^{ikx}
$$

We can then take the $r$-th derivative of $e^{ikx}$, which is, luckily, simple:

$$
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (-i\hbar)^r  \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \frac{\partial^r}{\partial x^r} e^{ikx}\\
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (-i\hbar)^r  \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) (ik)^r e^{ikx}\\
$$

We also know that $(-i)^r \cdot (i)^r = (-i\cdot i)^r = (-i^2)^r$, which is always equal to $1$:

$$
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi^*(x) \, (\hbar)^r  \, \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) k^r e^{ikx}\\
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, (\hbar k)^r  \, \int_{-\infty}^{+\infty} dx \, \psi^*(x) e^{ikx}\\
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, (\hbar k)^r  \left[ \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi(x) e^{-ikx} \right]^*\\
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, (\hbar k)^r  \tilde{\psi}^*(k)\\
$$

We can now bring the sum back into the integral, which should also be allowed under normal conditions:

$$
\langle \, f(\hat{p}) \, \rangle= \sum_{r=0}^{\infty} c_r \int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k) \, (\hbar k)^r  \tilde{\psi}^*(k)\\
\langle \, f(\hat{p}) \, \rangle= \int_{-\infty}^{+\infty} dk \, \left|\tilde{\psi}(k)\right|^2 \, \sum_{r=0}^{\infty} c_r (\hbar k)^r   \\
$$

We can recognise that the last term resembles a Maclaurin series for the same function with input $f(\hbar k)$:

$$
\langle \, f(\hat{p}) \, \rangle= \int_{-\infty}^{+\infty} dk \, \left|\tilde{\psi}(k)\right|^2 \, \sum_{r=0}^{\infty} c_r (\hbar k)^r   \\
\langle \, f(\hat{p}) \, \rangle= \int_{-\infty}^{+\infty} dk \, \left|\tilde{\psi}(k)\right|^2 \, f(\hbar k)   \\
$$

## Question 5

This question is all about the Dirac delta function, $\delta(x)$, which is defined as:

$$
\delta (x) =
\begin{cases}
\infty & x=0\\
0 & x\neq 0\\
\end{cases}
$$

Or more precisely, in integral form, as:

$$
\int_a^b dx\, \delta(x-\alpha)\, f(x) =
\begin{cases}
f(\alpha) & \alpha \in [a,b]\\
0 & \text{otherwise}
\end{cases}
$$

### (a): Evaluating

Evaluate the following integrals (listed below):

$$
\int_{-3}^1 dx \, \delta(x+2)\, (x^3-3x^2+2x-1)
$$

We can identify $f(x)$ to be $f(x) = x^3-3x^2+2x-1$.
Since $-2\in[-3,1]$, we can apply the formula:

$$
\int_{-3}^1 dx \, \delta(x+2)\, (x^3-3x^2+2x-1) = f(-2)\\
\int_{-3}^1 dx \, \delta(x+2)\, (x^3-3x^2+2x-1) = (-2)^3-3(-2)^2+2(-2)-1\\
\int_{-3}^1 dx \, \delta(x+2)\, (x^3-3x^2+2x-1) = \boxed{-25}\\
$$

Next, evaluate

$$
\int_0^\infty dx \, \delta(x-\pi) \, (\cos{3x} + 2).
$$

We know that $f(x) = \cos{3x} + 2$ and $\pi \in [0,\infty]$.

$$
\int_0^\infty dx \, \delta(x-\pi) \, (\cos{3x} + 2) = f(\pi)\\
\int_0^\infty dx \, \delta(x-\pi) \, (\cos{3x} + 2) = \cos{3\pi}+2\\
\int_0^\infty dx \, \delta(x-\pi) \, (\cos{3x} + 2) = \boxed{1}
$$

Lastly, evaluate

$$
\int_{-1}^1 dx\, \delta(x-2) \, e^{\left|x\right|+3}
$$

Since $2 \notin [-1, 1]$, the integral evaluates to $\boxed{0}$.

### (b): Equalities

To show that two expressions containing delta functions, $D_1(x)$ and $D_2(x)$, are equivalent, the following expression should be satisfied, where $f(x)$ is a smooth and continuous function:

$$
\int_{-\infty}^{\infty} dx \, D_1(x) \, f(x) = \int_{-\infty}^{\infty} dx \, D_2(x) \, f(x)
$$

#### Part (i)

$$
x\delta(x) = 0
$$

Identify $D_1(x) = x\delta(x)$. Now we need to show that

$$
\int_{-\infty}^{\infty} dx \, x\delta(x) \, f(x) = 0
$$

is true. Rearrange the LHS such that $\delta(x)$ is alone and $x$ joins $f(x)$:

$$
\int_{-\infty}^{\infty} dx \, \delta(x) \, xf(x) \\
$$

This is equal to $xf(x)$ being evaluated at $0$:

$$
\int_{-\infty}^{\infty} dx \, \delta(x) \, xf(x) = 0 \cdot f(0) = 0
$$

Hence, the LHS equals the RHS and the equality holds.

#### Part (ii)

$$
\delta(-x) = \delta(x)
$$

Identify $D_1(x) = \delta(-x)$ and $D_2(x) = \delta(x)$. Hence,

$$
\int_{-\infty}^{\infty} dx \, \delta(-x) \, f(x) = \int_{-\infty}^{\infty} dx \, \delta(x) \, f(x)
$$

We can make the substitution $u=-x \Longrightarrow du = -dx$ with bounds $[+\infty,-\infty]$:

$$
\int_{+\infty}^{-\infty} -du \, \delta(u) \, f(-u) = \int_{-\infty}^{\infty} dx \, \delta(x) \, f(x)\\
\int_{-\infty}^{+\infty} du \, \delta(u) \, f(-u) = \int_{-\infty}^{\infty} dx \, \delta(x) \, f(x)\\
f(-0) = f(0)\\
f(0) = f(0)
$$

Hence, true.

#### Part (iii)

$$
\delta(cx) = \frac{1}{\left|c\right|} \delta(x)
$$

Identify $D_1(x) = \delta(cx)$ and $D_2(x) = \frac{1}{\left|c\right|} \delta(x)$. Substitute and simplify the RHS:

$$
\int_{-\infty}^{\infty} dx \, \delta(cx) \, f(x) = \int_{-\infty}^{\infty} dx \, \frac{1}{\left|c\right|} \delta(x) \, f(x)\\
\int_{-\infty}^{\infty} dx \, \delta(cx) \, f(x) = \frac{1}{\left|c\right|} \int_{-\infty}^{\infty} dx \, \delta(x) \, f(x)\\
\int_{-\infty}^{\infty} dx \, \delta(cx) \, f(x) = \frac{1}{\left|c\right|} f(0)
$$

Make the substitution $u=cx \Longrightarrow du=c\cdot dx$ on the LHS:

$$
\int_{-\infty}^{\infty} dx \, \delta(cx) \, f(x) = \frac{1}{\left|c\right|} f(0)\\
\int_{-\infty}^{\infty} \frac{du}{c} \, \delta(u) \, f\left(\frac{u}{c}\right) = \frac{1}{\left|c\right|} f(0)\\
\frac{1}{c} f\left(\frac{0}{c}\right) = \frac{1}{\left|c\right|} f(0)\\
\frac{1}{c} f(0) = \frac{1}{\left|c\right|} f(0)\\
$$

I am going to disregard the absolute value since I hope we are dealing with positive values for $c$. Then, the expression becomes true for $c\neq 0$.

#### Part (iv)

$$
\int_{-\infty}^\infty dx \, \delta(a-x)\delta(b-x) = \delta(a-b)
$$

This one was quite confusing since we have to treat $b$ as a constant and $a$ as a variable. We can plug this into the integral:

$$
\int_{-\infty}^{\infty} da \, \left[\int_{-\infty}^\infty dx \, \delta(a-x)\delta(b-x) \right] \, f(a) = \int_{-\infty}^{\infty} da \, \delta(a-b) \, f(a)\\
$$

The RHS simplifies nicely to $f(b)$ since it is just the definition that we worked with previously, but with changed variables:

$$
\int_{-\infty}^{\infty} da \, \left[\int_{-\infty}^\infty dx \, \delta(a-x)\delta(b-x) \right] \, f(a) = \int_{-\infty}^{\infty} da \, \delta(a-b) \, f(a)\\
\int_{-\infty}^{\infty} da \, \left[\int_{-\infty}^\infty dx \, \delta(a-x)\delta(b-x) \right] \, f(a) = f(b)
$$

The LHS can be simplified by reversing the order of integration:

$$
\int_{-\infty}^{\infty} da \, \left[\int_{-\infty}^\infty dx \, \delta(a-x)\delta(b-x) \right] \, f(a) = f(b)\\
\int_{-\infty}^{\infty} dx \, \delta(b-x) \int_{-\infty}^\infty da \, \delta(a-x) f(a) = f(b)
$$

The inner integral simplifies to just $f(x)$:

$$
\int_{-\infty}^{\infty} dx \, \delta(b-x) \int_{-\infty}^\infty da \, \delta(a-x) f(a) = f(b)\\
\int_{-\infty}^{\infty} dx \, \delta(b-x) f(x) = f(b)\\
f(b) = f(b)
$$

Hence, this equality is also true.

#### Part (v)

$$
f(x)\delta(x-a) = f(a)\delta(x-a)
$$

We will now also have to use $g(x)$ inside the integral to not get confused:

$$
\int_{-\infty}^{\infty} dx \, f(x)\delta(x-a) \, g(x) = \int_{-\infty}^{\infty} dx \, f(a)\delta(x-a) \, g(x)\\
$$

We can basically group $g(x)$ and $f(x)$ together on the LHS, while moving $f(a)$ out on the RHS:

$$
\int_{-\infty}^{\infty} dx \, \delta(x-a) \, g(x)f(x) = f(a) \int_{-\infty}^{\infty} dx \, \delta(x-a) \, g(x)\\
$$

Then, by using the defining equations:

$$
g(a)f(a) = f(a) g(a)
$$

Hence, also true.

### (c): Representations of delta function

We can look at alternative representations of the Dirac delta function, which may help us in future questions.

#### Part (i)

$$
\delta(x) = \frac{1}{2\pi} \int_{-\infty}^{+\infty} dk \, e^{ikx}
$$

Plug both into our equation to show that it is valid:

$$
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) = \int_{-\infty}^{\infty} dx \, \left[ \frac{1}{2\pi} \int_{-\infty}^{+\infty} dk \, e^{ikx} \right]\, f(x)\\
$$

Swap the order of integration, which seems to be a recurring theme in QM so far:

$$
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) = \int_{-\infty}^{\infty} dk \, \frac{1}{2\pi} \int_{-\infty}^{+\infty} dx \,f(x)\, e^{ikx}\, \\
$$

This nested integral looks a lot like a Fourier transform... We can add a couple of negatives to reach the required format:

$$
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) = \int_{-\infty}^{\infty} dk \, \frac{1}{2\pi} \int_{-\infty}^{+\infty} dx \,f(x)\, e^{-i\,(-k)\,x}\, \\
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) = \int_{-\infty}^{\infty} dk \, \frac{1}{2\pi} \tilde{f}(-k) \\
$$

Now, if we look carefully, this is now just another Fourier transform evaluated at $x=0$ because $\exp{\left(ik\cdot 0\right)} = 1$:

$$
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) =\frac{1}{2\pi} \int_{-\infty}^{\infty} dk \, \tilde{f}(-k) \\
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) =\frac{1}{2\pi} \int_{-\infty}^{\infty} dk \, \tilde{f}(-k) e^{ik(0)} \\
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) = f(0)
$$

Then, the LHS simplifies using the already discussed rules, and we prove that this is in fact true:

$$
f(0) = f(0)
$$

#### Part (ii)

Next, we will look at a very intriguing function where $\exp{a} = e^a$:

$$
\delta(x) = \lim_{a\to 0} \,  \frac{1}{a\sqrt{\pi}} \, \exp{\left(-\left(x / a\right)^2\right)}
$$

This looks very similar to a normalised Gaussian bell due to the $\exp{-x^2}$ term! But here, we have also introduced $a$, which shrinks and makes the bell shape tighter and taller due to the $a$ in the denominator as well.

We can plug this in as well:

$$
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) = \int_{-\infty}^{\infty} dx \, \left[\lim_{a\to 0} \,  \frac{1}{a\sqrt{\pi}} \, \exp{\left(-\left(x / a\right)^2\right)} \right]\, f(x)\\
$$

We can move the limit outside the integral for now, as well as the $1/(a\sqrt{\pi})$ term:

$$
\int_{-\infty}^{\infty} dx \, \delta(x) \, f(x) = \lim_{a\to 0} \,  \frac{1}{a\sqrt{\pi}} \int_{-\infty}^{\infty} dx \, \left[ \exp{\left(-\left(x / a\right)^2\right)} \right]\, f(x)\\
$$

Then, we can make the substitution $u=x/a \Longrightarrow du = dx/a$, while also simplifying the LHS:

$$
f(0) = \lim_{a\to 0} \, \frac{1}{a\sqrt{\pi}} \int_{-\infty}^{\infty} a\, du \, e^{-u^2} \, f(u\cdot a)\\
f(0) = \lim_{a\to 0} \, \frac{1}{\sqrt{\pi}} \int_{-\infty}^{\infty} du \, e^{-u^2} \, f(u\cdot a)\\
$$

We can then evaluate the limit, giving us a constant function throughout:

$$
f(0) = \lim_{a\to 0} \, \frac{1}{\sqrt{\pi}} \int_{-\infty}^{\infty} du \, e^{-u^2} \, f(u\cdot a)\\
f(0) = f(0) \frac{1}{\sqrt{\pi}} \int_{-\infty}^{\infty} du \, e^{-u^2} \, \\
$$

Now, we are left with a very simple Gaussian integral which I have solved many times now using polar coordinates:

$$
f(0) = f(0) \, \frac{1}{\sqrt{\pi}} \int_{-\infty}^{\infty} du \, e^{-u^2} \, \\
f(0) = f(0) \, \frac{1}{\sqrt{\pi}} \cdot \sqrt{\pi}\\
f(0) = f(0)\\
$$

Hence, this representation is also true!

## Question 6

This question is all about the qualitative structure of wavefunctions. We are given a number of wavefunctions, which are all non-normalised and where $x$ is dimensionless. For each of these wavefunctions, we will have to:

- (a): Sketch the wavefunction and corresponding probability distribution. (_I will first sketch in my book, then transfer into $\LaTeX$_)
- (b): Compute the Fourier transform $\tilde{f}(k)$
- (c): Sketch $\tilde{\psi}(k)$ and the corresponding probability distribution. How does $\mathbb{P}(k)$ behave at large $k$ values?
- (d): Where will the particle most likely be found? Most likely momentum? How confident are we?

We will answer all these per wavefunction, in order of the wavefunctions instead of the order of the questions.

### Wavefunction 1

$$
\psi_1(x) \propto \delta(x-1)
$$

Sketching the real part of this function, we get a spike at $x=1$.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-1.5,0) -- (3.0,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\psi_1(x)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-1$};
\draw[line width=1.4pt, line cap=round] (-1.3,0) -- (0.7,0);
\draw[line width=1.4pt, line cap=round] plot[domain=0.7:1.3, samples=81] (\x, {1.4*exp(-(\x-1)*(\x-1)/0.006)});
\draw[line width=1.4pt, line cap=round] (1.3,0) -- (2.7,0);
\end{scope}

\begin{scope}[shift={(5.5,0)}]
\draw[thin] (-1.5,0) -- (3.0,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(x)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-1$};
\draw[line width=1.4pt, line cap=round] (-1.3,0) -- (0.75,0);
\draw[line width=1.4pt, line cap=round] plot[domain=0.75:1.25, samples=81] (\x, {1.6*exp(-(\x-1)*(\x-1)/0.003)});
\draw[line width=1.4pt, line cap=round] (1.25,0) -- (2.7,0);
\end{scope}
\end{tikzpicture}
```

Then, compute $\tilde{\psi}(k)$:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} dx \, \psi(x) e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} dx \, \delta(x-1) e^{-ikx}\\
$$

We can use the discovered definition of delta functions and say that $f(x) = e^{-ikx}$, hence this integral will give us $f(1)$:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{\infty} dx\, \delta(x-1) e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} f(1)\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} e^{-ik}
$$

We can then take the modulus squared to get our probability density:

$$
\mathbb{P}(k) = \left|\tilde{\psi}(k) \right|^2\\
\mathbb{P}(k) = \left|\frac{1}{\sqrt{2\pi}} e^{-ik} \right|^2\\
\mathbb{P}(k) = \frac{1}{2\pi}
$$

To plot this, we can express $e^{-ik}$ as $\cos{(-k)} + i\sin{(-k)}$, where we would take only the real part $\mathbb{Re}\{ e^{-ik} \} = \cos{k}$ due to symmetry.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$k$};
\draw[thin] (0,-1.5) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\tilde{\psi}(k)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1.2) -- (-0.08,1.2) node[above left] {$\frac{1}{\sqrt{2\pi}}$};
\draw[thin] (0.08,-1.2) -- (-0.08,-1.2) node[left] {$-\frac{1}{\sqrt{2\pi}}$};
\draw[line width=1.4pt] plot[domain=-2.2:2.2, samples=161] (\x, {1.2*cos(180*\x)});
\end{scope}

\begin{scope}[shift={(5.6,0)}]
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(k)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,0.48) -- (-0.08,0.48) node[above left] {$\frac{1}{2\pi}$};
\draw[line width=1.4pt] (-2.2,0.48) -- (2.2,0.48);
\end{scope}
\end{tikzpicture}
```

When $k$ is large, $\mathbb{P}(k)$ does not change, remaining constant. This means we are very likely to find the particle at $x=1$ with $\Delta x \sim \text{small}$, but we are unsure about momentum, hence $\Delta p \sim \text{high}$.

### Wavefunction 2

$$
\psi_2(x) = \delta(x-2)
$$

This will look very similar to our previous one, but now the peak is at $x=2$.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-1.0,0) -- (3.5,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\psi_2(x)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (3,0.08) -- (3,-0.08) node[below] {$3$};
\draw[line width=1.4pt, line cap=round] (-0.8,0) -- (1.7,0);
\draw[line width=1.4pt, line cap=round] plot[domain=1.7:2.3, samples=81] (\x, {1.4*exp(-(\x-2)*(\x-2)/0.006)});
\draw[line width=1.4pt, line cap=round] (2.3,0) -- (3.2,0);
\end{scope}

\begin{scope}[shift={(5.5,0)}]
\draw[thin] (-1.0,0) -- (3.5,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(x)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (3,0.08) -- (3,-0.08) node[below] {$3$};
\draw[line width=1.4pt, line cap=round] (-0.8,0) -- (1.75,0);
\draw[line width=1.4pt, line cap=round] plot[domain=1.75:2.25, samples=81] (\x, {1.6*exp(-(\x-2)*(\x-2)/0.003)});
\draw[line width=1.4pt, line cap=round] (2.25,0) -- (3.2,0);
\end{scope}
\end{tikzpicture}
```

Now, compute $\tilde{\psi}(k)$:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dk \, \delta(x-2) \, e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \, f(2)
$$

where $f(x) = e^{-ikx}$:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \, f(2)\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \, e^{-2ik}
$$

With the real part:

$$
\mathbb{Re}\{\tilde{\psi}(k) \} = \frac{1}{\sqrt{2\pi}} \cos{2k}
$$

Getting the probability density $\mathbb{P}(k)$:

$$
\mathbb{P}(k) = \left|\tilde{\psi}(k) \right|^2\\
\mathbb{P}(k) = \left|\frac{1}{\sqrt{2\pi}} \, e^{-2ik} \right|^2\\
\mathbb{P}(k) = \frac{1}{2\pi}
$$

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$k$};
\draw[thin] (0,-1.5) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\tilde{\psi}(k)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1.2) -- (-0.08,1.2) node[above left] {$\frac{1}{\sqrt{2\pi}}$};
\draw[thin] (0.08,-1.2) -- (-0.08,-1.2) node[below left] {$-\frac{1}{\sqrt{2\pi}}$};
\draw[line width=1.4pt] plot[domain=-2.2:2.2, samples=221] (\x, {1.2*cos(360*\x)});
\end{scope}

\begin{scope}[shift={(5.6,0)}]
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(k)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,0.48) -- (-0.08,0.48) node[above left] {$\frac{1}{2\pi}$};
\draw[line width=1.4pt] (-2.2,0.48) -- (2.2,0.48);
\end{scope}
\end{tikzpicture}
```

As in the previous example, we would most likely find the particle at $x=2$, and the most likely momentum is unknown with $\Delta x \sim \text{small}, \Delta p \sim \text{large}$.

### Wavefunction 3

$$
\psi_3(x) = e^{ix}
$$

In this case, the position is not well localised; instead, we get an oscillatory pattern following $\cos{x}$.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$x$};
\draw[thin] (0,-1.4) -- (0,1.7) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\psi_3(x)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1) -- (-0.08,1) node[above left] {$1$};
\draw[thin] (0.08,-1) -- (-0.08,-1) node[below left] {$-1$};
\draw[line width=1.4pt] plot[domain=-2.2:2.2, samples=161] (\x, {cos(180*\x)});
\end{scope}

\begin{scope}[shift={(5.6,0)}]
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,1.7) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(x)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1) -- (-0.08,1) node[above left] {$1$};
\draw[line width=1.4pt] (-2.2,1) -- (2.2,1);
\end{scope}
\end{tikzpicture}
```

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx} \\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, e^{ix} \, e^{-ikx} \\
$$

We can combine the powers on the exponential:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, e^{ix} \, e^{-ikx} \\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, e^{ix(1-k)}\\
$$

We can also recall from 5(c)(i) that we can express the Dirac delta function in the following way:

$$
\delta(x) = \frac{1}{2\pi} \int_{-\infty}^{+\infty} dk\, e^{ikx}
$$

In our situation, we will have to swap the variables and translate $k$:

$$
\delta(1-k) = \frac{1}{2\pi} \int_{-\infty}^{+\infty} dx\, e^{i(1-k)x}
$$

Hence, we can use this in our Fourier transform:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, e^{ix(1-k)}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \left[ 2\pi \delta(1-k) \right]\\
\tilde{\psi}(k) = \sqrt{2\pi} \, \delta(k-1)\\
$$

Now, the probability density will produce a large spike at $k=1$, as will the graph of $\tilde{\psi}(k)$.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-1.5,0) -- (3.0,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\tilde{\psi}(k)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-1$};
\draw[line width=1.4pt, line cap=round] (-1.3,0) -- (0.7,0);
\draw[line width=1.4pt, line cap=round] plot[domain=0.7:1.3, samples=81] (\x, {1.4*exp(-(\x-1)*(\x-1)/0.006)});
\draw[line width=1.4pt, line cap=round] (1.3,0) -- (2.7,0);
\end{scope}

\begin{scope}[shift={(5.5,0)}]
\draw[thin] (-1.5,0) -- (3.0,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(k)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-1$};
\draw[line width=1.4pt, line cap=round] (-1.3,0) -- (0.75,0);
\draw[line width=1.4pt, line cap=round] plot[domain=0.75:1.25, samples=81] (\x, {1.6*exp(-(\x-1)*(\x-1)/0.003)});
\draw[line width=1.4pt, line cap=round] (1.25,0) -- (2.7,0);
\end{scope}
\end{tikzpicture}
```

As you can see, the position of the particle is now unknown with $\Delta x \sim \text{large}$ and the momentum is very definite with $p=\hbar k \Longrightarrow p = \hbar \cdot 1$, along with $\Delta p \sim \text{small}$.

### Wavefunction 4

$$
\psi_4(x) = e^{i2x}
$$

This function will look similar to the last one; only the wavelength will be altered.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$x$};
\draw[thin] (0,-1.4) -- (0,1.7) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\psi_4(x)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1) -- (-0.08,1) node[above left] {$1$};
\draw[thin] (0.08,-1) -- (-0.08,-1) node[below left] {$-1$};
\draw[line width=1.4pt] plot[domain=-2.2:2.2, samples=221] (\x, {cos(360*\x)});
\end{scope}

\begin{scope}[shift={(5.6,0)}]
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,1.7) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(x)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1) -- (-0.08,1) node[above left] {$1$};
\draw[line width=1.4pt] (-2.2,1) -- (2.2,1);
\end{scope}
\end{tikzpicture}
```

Now, to calculate $\tilde{\psi}(k)$, we follow the same procedure:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, e^{i2x} \, e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, e^{ix(2-k)}
$$

Apply the same method of translating the integral into the Dirac delta function:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \left[ 2\pi \delta(2-k) \right]\\
\tilde{\psi}(k) = \sqrt{2\pi} \delta(k-2)
$$

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-1.0,0) -- (3.5,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\tilde{\psi}(k)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (3,0.08) -- (3,-0.08) node[below] {$3$};
\draw[line width=1.4pt, line cap=round] (-0.8,0) -- (1.7,0);
\draw[line width=1.4pt, line cap=round] plot[domain=1.7:2.3, samples=81] (\x, {1.4*exp(-(\x-2)*(\x-2)/0.006)});
\draw[line width=1.4pt, line cap=round] (2.3,0) -- (3.2,0);
\end{scope}

\begin{scope}[shift={(5.5,0)}]
\draw[thin] (-1.0,0) -- (3.5,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(k)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (3,0.08) -- (3,-0.08) node[below] {$3$};
\draw[line width=1.4pt, line cap=round] (-0.8,0) -- (1.75,0);
\draw[line width=1.4pt, line cap=round] plot[domain=1.75:2.25, samples=81] (\x, {1.6*exp(-(\x-2)*(\x-2)/0.003)});
\draw[line width=1.4pt, line cap=round] (2.25,0) -- (3.2,0);
\end{scope}
\end{tikzpicture}
```

The position of the particle is again unknown with $\Delta x \sim \text{large}$ and the momentum is definite at $p=\hbar \cdot 2$, $\Delta p \sim \text{small}$.

### Wavefunction 5

$$
\psi_5(x) = \delta(x-1) + \delta(x-2)
$$

This wavefunction is now a linear superposition of two peaks. The graph will now contain two peaks, as will the probability density. We will also see no interference effects because the middle $2\delta(x-1)\delta(x-2)$ term will always be equal to $0$, unless $1=2$.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-1.0,0) -- (3.5,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\psi_5(x)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (3,0.08) -- (3,-0.08) node[below] {$3$};
\draw[line width=1.4pt, line cap=round] (-0.8,0) -- (0.7,0);
\draw[line width=1.4pt, line cap=round] plot[domain=0.7:1.3, samples=81] (\x, {1.4*exp(-(\x-1)*(\x-1)/0.006)});
\draw[line width=1.4pt, line cap=round] (1.3,0) -- (1.7,0);
\draw[line width=1.4pt, line cap=round] plot[domain=1.7:2.3, samples=81] (\x, {1.4*exp(-(\x-2)*(\x-2)/0.006)});
\draw[line width=1.4pt, line cap=round] (2.3,0) -- (3.2,0);
\end{scope}

\begin{scope}[shift={(5.5,0)}]
\draw[thin] (-1.0,0) -- (3.5,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(x)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (3,0.08) -- (3,-0.08) node[below] {$3$};
\draw[line width=1.4pt, line cap=round] (-0.8,0) -- (0.75,0);
\draw[line width=1.4pt, line cap=round] plot[domain=0.75:1.25, samples=81] (\x, {1.6*exp(-(\x-1)*(\x-1)/0.003)});
\draw[line width=1.4pt, line cap=round] (1.25,0) -- (1.75,0);
\draw[line width=1.4pt, line cap=round] plot[domain=1.75:2.25, samples=81] (\x, {1.6*exp(-(\x-2)*(\x-2)/0.003)});
\draw[line width=1.4pt, line cap=round] (2.25,0) -- (3.2,0);
\end{scope}
\end{tikzpicture}
```

Now, take the Fourier transform:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \left[  \delta(x-1) + \delta(x-2) \right] \, e^{-ikx}
$$

We can split the integral into two:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}\left[ \int_{-\infty}^{+\infty} dx \, \delta(x-1) \,e^{-ikx} + \int_{-\infty}^{+\infty} dx \, \delta(x-2)\,e^{-ikx} \right]\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}\left[ f(1) + f(2) \right]\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}\left[ e^{ik} + e^{i2k} \right]
$$

Taking the modulus squared of this function, we will encounter lots of interference:

$$
\mathbb{P}(k) = \left|\tilde{\psi}(k) \right|^2\\
\mathbb{P}(k) = \left|\frac{1}{\sqrt{2\pi}}\left[ e^{ik} + e^{i2k} \right] \right|^2\\
\mathbb{P}(k) = \frac{1}{2\pi} \left|e^{ik} + e^{i2k} \right|^2\\
\mathbb{P}(k) = \frac{1}{2\pi} (e^{ik} + e^{i2k})(e^{-ik} + e^{-i2k})\\
\mathbb{P}(k) = \frac{1}{2\pi} (e^{ik}\cdot e^{-ik} + e^{ik}\cdot e^{-i2k} + e^{i2k}\cdot e^{-ik} + e^{i2k}\cdot e^{-i2k})\\
\mathbb{P}(k) = \frac{1}{2\pi} (2 + e^{-ik} + e^{ik})\\
$$

Now, convert everything to sinusoidal functions:

$$
\mathbb{P}(k) = \frac{1}{2\pi} (2 + \cos{(-k)} + i\sin{(-k)} + \cos{(k)} + i\sin{(k)})\\
\mathbb{P}(k) = \frac{1}{2\pi} (2 + 2\cos{k})\\
\mathbb{P}(k) = \frac{1}{\pi} (1 + \cos{k})\\
$$

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$k$};
\draw[thin] (0,-1.1) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\tilde{\psi}(k)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,-0.08) -- (-1,0.08) node[above] {$-\pi$};
\draw[thin] (1,-0.08) -- (1,0.08) node[above] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1.3962) -- (-0.08,1.3962) node[above left] {$\frac{2}{\sqrt{2\pi}}$};
\draw[thin] (0.08,-0.7854) -- (-0.08,-0.7854) node[below left] {$-\frac{9}{8\sqrt{2\pi}}$};
\draw[line width=1.4pt] plot[domain=-2.2:2.2, samples=221] (\x, {0.6981*(cos(180*\x)+cos(360*\x))});
\end{scope}

\begin{scope}[shift={(5.6,0)}]
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(k)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1.1140) -- (-0.08,1.1140) node[above left] {$\frac{2}{\pi}$};
\draw[line width=1.4pt] plot[domain=-2.2:2.2, samples=161] (\x, {0.5570*(1+cos(180*\x))});
\end{scope}
\end{tikzpicture}
```

As you can see, the position is defined, but not exact. It can either be at $x=1$ or $x=2$. But $\Delta x \sim \text{small}$. Momentum, on the other hand, is massively unknown with $\Delta p \sim \text{large}$.

### Wavefunction 6

$$
\psi_6(x) = e^{ix} + e^{i2x}
$$

Taking the real part of this will give us a combination of two cosines:

$$
\mathbb{Re} \{e^{ix} + e^{i2x} \} = \cos{(x)} + \cos{(2x)}
$$

The probability density of this will also be a cosine:

$$
\mathbb{P}(x) = \left|\psi(x) \right|^2\\
\mathbb{P}(x) = \left|e^{ix} + e^{i2x} \right|^2\\
\mathbb{P}(x) = 2(1 + \cos{x})\\
$$

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$x$};
\draw[thin] (0,-1.0) -- (0,2.5) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\psi_6(x)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,-0.08) -- (-1,0.08) node[above] {$-\pi$};
\draw[thin] (1,-0.08) -- (1,0.08) node[above] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,1) -- (-0.08,1) node[above left] {$2$};
\draw[thin] (0.08,-0.5625) -- (-0.08,-0.5625) node[below left] {$-\frac{9}{8}$};
\draw[line width=1.4pt] plot[domain=-2.2:2.2, samples=221] (\x, {0.5*(cos(180*\x)+cos(360*\x))});
\end{scope}

\begin{scope}[shift={(5.6,0)}]
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.5) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(x)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-2\pi$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\pi$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\pi$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2\pi$};
\draw[thin] (0.08,2) -- (-0.08,2) node[above left] {$4$};
\draw[line width=1.4pt] plot[domain=-2.2:2.2, samples=161] (\x, {1+cos(180*\x)});
\end{scope}
\end{tikzpicture}
```

Take the Fourier transform:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \left[ e^{ix} + e^{i2x} \right] \, e^{-ikx}\\
$$

We can again split this into two integrals:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \left[ e^{ix} + e^{i2x} \right] \, e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}  \left[\int_{-\infty}^{+\infty} dx \, e^{ix} \, e^{-ikx} + \int_{-\infty}^{+\infty} dx \,e^{i2x} \, e^{-ikx}\right] \\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}  \left[\int_{-\infty}^{+\infty} dx \, e^{ix(1-k)} + \int_{-\infty}^{+\infty} dx \,e^{ix(2-k)} \right] \\
$$

Then recall that we can use the Dirac delta function again:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}  \left[\int_{-\infty}^{+\infty} dx \, e^{ix(1-k)} + \int_{-\infty}^{+\infty} dx \,e^{ix(2-k)} \right] \\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}  \left[2\pi \delta(k-1) + 2\pi\delta(k-2) \right] \\
\tilde{\psi}(k) = \sqrt{2\pi}  \left[\delta(k-1) + \delta(k-2) \right] \\
$$

This gives us two peaks in both graphs.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-1.0,0) -- (3.5,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\tilde{\psi}(k)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (3,0.08) -- (3,-0.08) node[below] {$3$};
\draw[line width=1.4pt, line cap=round] (-0.8,0) -- (0.7,0);
\draw[line width=1.4pt, line cap=round] plot[domain=0.7:1.3, samples=81] (\x, {1.4*exp(-(\x-1)*(\x-1)/0.006)});
\draw[line width=1.4pt, line cap=round] (1.3,0) -- (1.7,0);
\draw[line width=1.4pt, line cap=round] plot[domain=1.7:2.3, samples=81] (\x, {1.4*exp(-(\x-2)*(\x-2)/0.006)});
\draw[line width=1.4pt, line cap=round] (2.3,0) -- (3.2,0);
\end{scope}

\begin{scope}[shift={(5.5,0)}]
\draw[thin] (-1.0,0) -- (3.5,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(k)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$1$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$2$};
\draw[thin] (3,0.08) -- (3,-0.08) node[below] {$3$};
\draw[line width=1.4pt, line cap=round] (-0.8,0) -- (0.75,0);
\draw[line width=1.4pt, line cap=round] plot[domain=0.75:1.25, samples=81] (\x, {1.6*exp(-(\x-1)*(\x-1)/0.003)});
\draw[line width=1.4pt, line cap=round] (1.25,0) -- (1.75,0);
\draw[line width=1.4pt, line cap=round] plot[domain=1.75:2.25, samples=81] (\x, {1.6*exp(-(\x-2)*(\x-2)/0.003)});
\draw[line width=1.4pt, line cap=round] (2.25,0) -- (3.2,0);
\end{scope}
\end{tikzpicture}
```

Here we initially had an unknown position with $\Delta x \sim \text{large}$, but we have a definite momentum of either $p=\hbar$ or $p=2\hbar$.

### Wavefunction 7

$$
\psi_7(x) =
\begin{cases}
N & -\frac{a}{2} \leq x \leq \frac{a}{2}\\
0 & \text{otherwise}
\end{cases}
$$

So this function is a constant on a particular interval with length $a$, and $0$ otherwise. This most likely means that we have used a possibly infinite number of momenta to create interference in such a way that it makes the function discontinuous.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\psi_7(x)\}$};
\node[below left] at (0,0) {$0$};
\node[below] at (-1,-0.10) {$-\frac{a}{2}$};
\node[below] at (1,-0.10) {$\frac{a}{2}$};
\draw[thin] (0.08,1.2) -- (-0.08,1.2) node[above left] {$N$};
\draw[line width=1.4pt] (-2.2,0) -- (-1.07,0);
\draw[line width=1.0pt] (-1,0) circle (0.07);
\draw[thin, dashed] (-1,0.07) -- (-1,1.2);
\fill (-1,1.2) circle (0.07);
\draw[line width=1.4pt] (-1,1.2) -- (1,1.2);
\fill (1,1.2) circle (0.07);
\draw[thin, dashed] (1,0.07) -- (1,1.2);
\draw[line width=1.0pt] (1,0) circle (0.07);
\draw[line width=1.4pt] (1.07,0) -- (2.2,0);
\end{scope}

\begin{scope}[shift={(5.6,0)}]
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,2.0) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(x)$};
\node[below left] at (0,0) {$0$};
\node[below] at (-1,-0.10) {$-\frac{a}{2}$};
\node[below] at (1,-0.10) {$\frac{a}{2}$};
\draw[thin] (0.08,1.2) -- (-0.08,1.2) node[above left] {$N^2$};
\draw[line width=1.4pt] (-2.2,0) -- (-1.07,0);
\draw[line width=1.0pt] (-1,0) circle (0.07);
\draw[thin, dashed] (-1,0.07) -- (-1,1.2);
\fill (-1,1.2) circle (0.07);
\draw[line width=1.4pt] (-1,1.2) -- (1,1.2);
\fill (1,1.2) circle (0.07);
\draw[thin, dashed] (1,0.07) -- (1,1.2);
\draw[line width=1.0pt] (1,0) circle (0.07);
\draw[line width=1.4pt] (1.07,0) -- (2.2,0);
\end{scope}
\end{tikzpicture}
```

Let us attempt to take the Fourier transform. Since it is a piecewise function, we will transform only the defined interval first:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}  \int_{-a/2}^{a/2} dx \, N \, e^{ikx}\\
$$

We can make the substitution $u=ikx \Longrightarrow du = ik\, dx$. Then $u_1 = aik/2$ and $u_2 = -aik/2$:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}}  \int_{-a/2}^{a/2} dx \, N \, e^{ikx}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}}  \int_{-aik/2}^{aik/2} \frac{du}{ik} \, e^{u}\\
\tilde{\psi}(k) = \frac{-iN}{k\sqrt{2\pi}}  \int_{-aik/2}^{aik/2} du \, e^{u}\\
\tilde{\psi}(k) = \frac{-iN}{k\sqrt{2\pi}}  \left[e^u \right]_{-aik/2}^{+aik/2}\\
\tilde{\psi}(k) = \frac{-iN}{k\sqrt{2\pi}}  \left[e^{aik/2} - e^{-aik/2} \right]\\
\tilde{\psi}(k) = \frac{-iN}{k\sqrt{2\pi}}  \left[\left(\cos{\left(\frac{ak}{2}\right)} + i\sin{\left(\frac{ak}{2}\right)}\right) - \left(\cos{\left(\frac{ak}{2}\right)} - i\sin{\left(\frac{ak}{2}\right)}\right) \right]\\
\tilde{\psi}(k) = \frac{-i2N}{k\sqrt{2\pi}}  i\sin{\left(\frac{ak}{2}\right)}\\
$$

As you can see, the $i$ gets cancelled out, leaving us with a sine:

$$
\tilde{\psi}(k) = \frac{-i2N}{k\sqrt{2\pi}}  i\sin{\left(\frac{ak}{2}\right)}\\
\tilde{\psi}(k) = \frac{2N\sin{(ak / 2)}}{k\sqrt{2\pi}} \\
$$

The function seems like it will blow up at $k=0$; however, we can use a Taylor series to fix that, as well as by plugging in $k=0$ in the original integral.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$k$};
\draw[thin] (0,-0.6) -- (0,2.2) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\tilde{\psi}(k)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below left] {$-\frac{4\pi}{a}$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below right] {$-\frac{2\pi}{a}$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below left] {$\frac{2\pi}{a}$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below right] {$\frac{4\pi}{a}$};
\draw[thin] (0.08,1.5) -- (-0.08,1.5) node[above left] {$\frac{Na}{\sqrt{2\pi}}$};
\draw[line width=1.4pt, line cap=round] plot[domain=-2.25:-0.02, samples=101] (\x, {1.5*sin(180*\x)/(3.14159265*\x)});
\draw[line width=1.4pt, line cap=round] (-0.02,1.49901) -- (0,1.5) -- (0.02,1.49901);
\draw[line width=1.4pt, line cap=round] plot[domain=0.02:2.25, samples=101] (\x, {1.5*sin(180*\x)/(3.14159265*\x)});
\end{scope}

\begin{scope}[shift={(5.6,0)}]
\draw[thin] (-2.4,0) -- (2.4,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,2.2) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(k)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (-2,0.08) -- (-2,-0.08) node[below] {$-\frac{4\pi}{a}$};
\draw[thin] (-1,0.08) -- (-1,-0.08) node[below] {$-\frac{2\pi}{a}$};
\draw[thin] (1,0.08) -- (1,-0.08) node[below] {$\frac{2\pi}{a}$};
\draw[thin] (2,0.08) -- (2,-0.08) node[below] {$\frac{4\pi}{a}$};
\draw[thin] (0.08,1.5) -- (-0.08,1.5) node[above left] {$\frac{N^2 a^2}{2\pi}$};
\draw[line width=1.4pt, line cap=round] plot[domain=-2.25:-0.02, samples=101] (\x, {1.5*(sin(180*\x)/(3.14159265*\x))*(sin(180*\x)/(3.14159265*\x))});
\draw[line width=1.4pt, line cap=round] (-0.02,1.49803) -- (0,1.5) -- (0.02,1.49803);
\draw[line width=1.4pt, line cap=round] plot[domain=0.02:2.25, samples=101] (\x, {1.5*(sin(180*\x)/(3.14159265*\x))*(sin(180*\x)/(3.14159265*\x))});
\end{scope}
\end{tikzpicture}
```

Here we can see that neither the position nor the momentum is known very precisely, with both uncertainties being not too small.

### Wavefunction 8

The final wavefunction,

$$
\psi_8(x) = N \cdot \exp{\left(-\frac{(x-x_0)^2}{a^2} \right)} \cdot \exp{\left(ik_0x\right)}
$$

So, as we can see, it is clearly a Gaussian shifted by $x_0$ alongside a cosine (if we look at the real part) which adds extra layers, all scaled up by $N$.

The probability density of this will be the following:

$$
\mathbb{P}(x) = \left[ N \cdot \exp{\left(-\frac{(x-x_0)^2}{a^2} \right)} \cdot \exp{\left(-ik_0x\right)} \right] \cdot \left[ N \cdot \exp{\left(-\frac{(x-x_0)^2}{a^2} \right)} \cdot \exp{\left(ik_0x\right)} \right]\\
\mathbb{P}(x) = N^2 \cdot \exp{\left(-2\frac{(x-x_0)^2}{a^2} \right)} \cdot \exp{\left(-ik_0x\right)} \cdot \exp{\left(+ik_0x\right)}\\
\mathbb{P}(x) = N^2 \cdot \exp{\left(-2\frac{(x-x_0)^2}{a^2} \right)}\\
$$

which will look like a simple Gaussian with a single peak of height $N^2$.

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-0.6,0) -- (3.8,0) node[right] {$x$};
\draw[thin] (0,-1.6) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\psi_8(x)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (0.08,1.3) -- (-0.08,1.3) node[left] {$N$};
\draw[thin] (0.08,-1.3) -- (-0.08,-1.3) node[left] {$-N$};
\draw[thin, dashed] (1.6,-1.45) -- (1.6,1.45);
\node[below] at (1.6,-1.45) {$x_0$};
\draw[thin, dashed] plot[domain=-0.4:3.6, samples=101] (\x, {1.3*exp(-(\x-1.6)*(\x-1.6)/0.5625)});
\draw[thin, dashed] plot[domain=-0.4:3.6, samples=101] (\x, {-1.3*exp(-(\x-1.6)*(\x-1.6)/0.5625)});
\draw[line width=1.4pt] plot[domain=-0.4:3.6, samples=301] (\x, {1.3*exp(-(\x-1.6)*(\x-1.6)/0.5625)*cos(900*\x)});
\end{scope}

\begin{scope}[shift={(5.4,0)}]
\draw[thin] (-0.6,0) -- (3.8,0) node[right] {$x$};
\draw[thin] (0,-0.3) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(x)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1.6,0.08) -- (1.6,-0.08) node[below] {$x_0$};
\draw[thin] (0.08,1.3) -- (-0.08,1.3) node[left] {$N^2$};
\draw[thin, dashed] (1.6,0) -- (1.6,1.3);
\draw[line width=1.4pt] plot[domain=-0.4:3.6, samples=121] (\x, {1.3*exp(-2*(\x-1.6)*(\x-1.6)/0.5625)});
\end{scope}
\end{tikzpicture}
```

Let us try taking the Fourier transform:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, \psi(x) \, e^{-ikx}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, N \cdot \exp{\left(-\frac{(x-x_0)^2}{a^2} \right)} \cdot \exp{\left(ik_0x\right)} \, \exp{\left(-ikx\right)}\\
$$

Combining the three exponentials gives us:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, N \cdot \exp{\left(-\frac{(x-x_0)^2}{a^2} + ik_0x - ikx \right)}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, N \cdot \exp{\left(-\frac{(x-x_0)^2}{a^2} + ix(k_0-k) \right)}\\
$$

We can also perform a substitution $u = x-x_0 \Longrightarrow du = dx$ to center our Gaussian:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} dx \, N \cdot \exp{\left(-\frac{(x-x_0)^2}{a^2} + ix(k_0-k) \right)}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} du \, N \cdot \exp{\left(-\frac{u^2}{a^2} + i(u+x_0)(k_0-k) \right)}\\
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} du \, N \cdot \exp{\left(-\frac{u^2}{a^2} + iu(k_0-k) + ix_0(k-k_0) \right)}\\
$$

We can pull out the constants:

$$
\tilde{\psi}(k) = \frac{1}{\sqrt{2\pi}} \int_{-\infty}^{+\infty} du \, N \cdot \exp{\left(-\frac{u^2}{a^2} + iu(k_0-k) + ix_0(k_0-k) \right)}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left(-\frac{u^2}{a^2} + iu(k_0-k) \right)}\\
$$

We can now attempt to complete the square:

$$
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left(-\frac{u^2}{a^2} + iu(k_0-k) \right)}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left(\frac{-1}{a^2} \left[u^2 - iua^2(k_0-k) \right] \right)}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left(\frac{-1}{a^2} \left[\left(u - \frac{ia^2(k_0-k)}{2}\right)^2 - \left(\frac{ia^2(k_0-k)}{2} \right)^2 \right] \right)}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left(\frac{-1}{a^2} \left[\left(u - \frac{ia^2(k_0-k)}{2}\right)^2 + \frac{a^4(k_0-k)^2}{4} \right] \right)}\\
$$

Looks insane, but if we just redistribute this $-1/a^2$ back:

$$
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left(\frac{-1}{a^2} \left[\left(u - \frac{ia^2(k_0-k)}{2}\right)^2 + \frac{a^4(k_0-k)^2}{4} \right] \right)}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left( \frac{-1}{a^2} \cdot \left(u - \frac{ia^2(k_0-k)}{2}\right)^2 + \frac{-1}{a^2} \frac{a^4(k_0-k)^2}{4} \right)}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left( \frac{-1}{a^2} \cdot \left(u - \frac{ia^2(k_0-k)}{2}\right)^2 - \frac{a^2(k_0-k)^2}{4} \right)}\\
$$

Since that second part is all constants, we can pull it out:

$$
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} \int_{-\infty}^{+\infty} du \exp{\left( \frac{-1}{a^2} \cdot \left(u - \frac{ia^2(k_0-k)}{2}\right)^2 - \frac{a^2(k_0-k)^2}{4} \right)}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} e^{-a^2(k_0-k)^2 / 4} \int_{-\infty}^{+\infty} du \exp{\left(-\left(\frac{u}{a} - \frac{ia(k_0-k)}{2}\right)^2\right)}\\
$$

We can take a final substitution $t = \frac{u}{a} - \frac{ia(k_0-k)}{2} \Longrightarrow dt = \frac{du}{a}$:

$$
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} e^{-a^2(k_0-k)^2 / 4} \int_{-\infty}^{+\infty} du \exp{\left(-\left(\frac{u}{a} - \frac{ia(k_0-k)}{2}\right)^2\right)}\\
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} e^{-a^2(k_0-k)^2 / 4} \int_{-\infty}^{+\infty} dt \cdot a \, e^{-t^2} \\
$$

This becomes a simple Gaussian integral:

$$
\tilde{\psi}(k) = \frac{N}{\sqrt{2\pi}} e^{ix_0(k_0-k)} e^{-a^2(k_0-k)^2 / 4} \int_{-\infty}^{+\infty} dt \cdot a \cdot e^{-t^2} \\
\tilde{\psi}(k) = \frac{Na}{\sqrt{2\pi}} e^{ix_0(k_0-k)} e^{-a^2(k_0-k)^2 / 4} \sqrt{\pi} \\
\tilde{\psi}(k) = \frac{Na\sqrt{2}}{2} e^{ix_0(k_0-k)} e^{-a^2(k_0-k)^2 / 4} \\
$$

Now, we can also see that one of the exponents is also a Gaussian!

$$
\tilde{\psi}(k) = \frac{Na\sqrt{2}}{2} e^{ix_0(k_0-k)} e^{-a^2(k_0-k)^2 / 4} \\
\tilde{\psi}(k) = \frac{Na\sqrt{2}}{2} \, \exp{\left(ix_0 (k_0 - k) \right)} \, \exp{\left(-\left( \frac{a(k_0-k)}{2}\right)^2 \right)} \\
$$

Now, I cannot be bothered to compute $\mathbb{P}$ after this...

```tikz
\begin{tikzpicture}
\begin{scope}
\draw[thin] (-0.6,0) -- (3.8,0) node[right] {$k$};
\draw[thin] (0,-1.6) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb R}\mathrm{e}\{\tilde{\psi}(k)\}$};
\node[below left] at (0,0) {$0$};
\draw[thin] (0.08,1.3) -- (-0.08,1.3) node[left] {$\frac{Na}{\sqrt{2}}$};
\draw[thin] (0.08,-1.3) -- (-0.08,-1.3) node[left] {$-\frac{Na}{\sqrt{2}}$};
\draw[thin, dashed] (1.6,-1.45) -- (1.6,1.45);
\node[below] at (1.6,-1.45) {$k_0$};
\draw[thin, dashed] plot[domain=-0.4:3.6, samples=101] (\x, {1.3*exp(-(\x-1.6)*(\x-1.6)/0.5625)});
\draw[thin, dashed] plot[domain=-0.4:3.6, samples=101] (\x, {-1.3*exp(-(\x-1.6)*(\x-1.6)/0.5625)});
\draw[line width=1.4pt] plot[domain=-0.4:3.6, samples=301] (\x, {1.3*exp(-(\x-1.6)*(\x-1.6)/0.5625)*cos(900*\x)});
\end{scope}

\begin{scope}[shift={(5.4,0)}]
\draw[thin] (-0.6,0) -- (3.8,0) node[right] {$k$};
\draw[thin] (0,-0.3) -- (0,1.8) node[above] {$\font\mybb=msbm10\relax\hbox{\mybb P}(k)$};
\node[below left] at (0,0) {$0$};
\draw[thin] (1.6,0.08) -- (1.6,-0.08) node[below] {$k_0$};
\draw[thin] (0.08,1.3) -- (-0.08,1.3) node[left] {$\frac{N^2 a^2}{2}$};
\draw[thin, dashed] (1.6,0) -- (1.6,1.3);
\draw[line width=1.4pt] plot[domain=-0.4:3.6, samples=121] (\x, {1.3*exp(-2*(\x-1.6)*(\x-1.6)/0.5625)});
\end{scope}
\end{tikzpicture}
```

Looks very similar to the initial graphs. In fact, nearly identical. But now, we know with a level of certainty both momentum and position.

For $\psi_8(x)$, the question also wants us to do extra things, like determine the normalisation constant $N$ up to an overall phase. We can integrate over all $k$, and the probability density should be equal to 1:

$$
\int_{-\infty}^{+\infty} dk \, \left| \tilde{\psi}(k) \right|^2 = 1\\
\int_{-\infty}^{+\infty} dk \, \tilde{\psi}(k)\, \tilde{\psi}^*(k)  = 1\\
$$

We can then substitute what we just found into this equation:

$$
\int_{-\infty}^{+\infty} dk \, \frac{Na\sqrt{2}}{2} \, \exp{\left(ix_0 (k_0 - k) \right)} \, \exp{\left(-\left( \frac{a(k_0-k)}{2}\right)^2 \right)} \frac{Na\sqrt{2}}{2} \, \exp{\left(-ix_0 (k_0 - k) \right)} \, \exp{\left(-\left( \frac{a(k_0-k)}{2}\right)^2 \right)}  = 1\\
\int_{-\infty}^{+\infty} dk \, \frac{(Na)^2\,2}{4} \, e^0 \, \exp{\left(-\left( \frac{a(k_0-k)}{2}\right)^2 \right)}^2 = 1\\
\frac{(Na)^2}{2} \,  \int_{-\infty}^{+\infty} dk \,\exp{\left(-2\left( \frac{a(k_0-k)}{2}\right)^2 \right)} = 1\\
$$

After rearranging, we can move the $2$ inside the exponent, which will help us to substitute later:

$$
\frac{(Na)^2}{2} \,  \int_{-\infty}^{+\infty} dk \,\exp{\left(-2\left( \frac{a(k_0-k)}{2}\right)^2 \right)} = 1\\
\int_{-\infty}^{+\infty} dk \,\exp{\left(-\left( \frac{a\sqrt{2}(k_0-k)}{2}\right)^2 \right)} = \frac{2}{(Na)^2}\\
$$

We can now make the substitution $u = \frac{a\sqrt{2}(k_0-k)}{2} \Longrightarrow du = \frac{-a\sqrt{2}\,dk}{2}$, in addition to the bounds being swapped:

$$
\int_{-\infty}^{+\infty} dk \,\exp{\left(-\left( \frac{a\sqrt{2}(k_0-k)}{2}\right)^2 \right)} = \frac{2}{(Na)^2}\\
\int_{+\infty}^{-\infty} \frac{-2}{a\sqrt{2}} du \, e^{-u^2} = \frac{2}{(Na)^2}\\
\int_{-\infty}^{+\infty} du \, e^{-u^2} = \frac{2}{(Na)^2} \frac{a\sqrt{2}}{2}\\
$$

We can see that the integral just becomes a Gaussian, and evaluates to $\sqrt{\pi}$:

$$
\int_{-\infty}^{+\infty} du \, e^{-u^2} = \frac{2}{(Na)^2} \frac{a\sqrt{2}}{2}\\
\sqrt{\pi} = \frac{\sqrt{2}}{N^2a}\\
$$

Now, rearrange for $N$:

$$
\sqrt{\pi} = \frac{\sqrt{2}}{N^2a}\\
N^2 = \frac{\sqrt{2}}{\sqrt{\pi}a}\\
N = \sqrt{\frac{\sqrt{2}}{\sqrt{\pi}a}}\\
N = \left(\frac{2}{\pi a^2} \right)^{1/4}\\
$$

Next, we have to determine the expected values $\langle \, x \, \rangle$ and $\langle \, p \, \rangle$, as well as uncertainties $\Delta x$ and $\Delta p$ in this state.

Recall that the expected value is given by the following equation:

$$
\langle \, x \, \rangle = \int_{-\infty}^{+\infty} dx \, \left| \psi(x) \right|^2 \, x
$$

Substituting $\psi(x)$, we get:

$$
\langle \, x \, \rangle = \int_{-\infty}^{+\infty} dx \, N^2  \, \exp{\left(-\frac{(x-x_0)^2}{a^2} \right)^2}  \, x\\
\langle \, x \, \rangle = N^2  \, \int_{-\infty}^{+\infty} dx  \, \exp{\left(-2\frac{(x-x_0)^2}{a^2} \right)}  \, x\\
$$

We can then make the substitution $u = x - x_0 \Longrightarrow du = dx$:

$$
\langle \, x \, \rangle = N^2  \, \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)}  \, (u+x_0)\\
\langle \, x \, \rangle = N^2  \left[  \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)} u \,  + \, x_0 \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)} \right]\\
$$

The integral on the left can be simplified by looking at even and odd functions. Since $u$ is odd, the whole integrand will be odd, meaning it will evaluate to $0$:

$$
\langle \, x \, \rangle = N^2  \left[  \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)} u \,  + \, x_0 \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)} \right]\\
\langle \, x \, \rangle = N^2  \left[  0  + \, x_0 \int_{-\infty}^{+\infty} du  \, \exp{\left(-\left(\frac{\sqrt{2}u}{a}\right)^2 \right)} \right]\\
$$

Meanwhile, the second integral has to be simplified using the Gaussian, hence the substitution $t = \sqrt{2}u/a \Longrightarrow dt = \sqrt{2}\,du/a$ works nicely:

$$
\langle \, x \, \rangle = N^2 \,  x_0 \, \frac{a}{\sqrt{2}} \, \int_{-\infty}^{+\infty} dt \, e^{-t^2} \\
\langle \, x \, \rangle = N^2 \,  x_0 \, \frac{a}{\sqrt{2}} \, \sqrt{\pi} \\
$$

Then, plug in $N^2$, which has a value of $\frac{\sqrt{2}}{\sqrt{\pi}a}$:

$$
\langle \, x \, \rangle = N^2 \,  x_0 \, \frac{a}{\sqrt{2}} \, \sqrt{\pi} \\
\langle \, x \, \rangle = \frac{\sqrt{2}}{\sqrt{\pi}a} \,  x_0 \, \frac{a}{\sqrt{2}} \, \sqrt{\pi} \\
\langle \, x \, \rangle = x_0 \,
$$

Wow! This simplified really nicely. The expected value for the position was encoded inside the Gaussian part of the wavefunction all along! My working theory is that since $\tilde{\psi}(k)$ follows a very similar pattern, the expected value for $k$ would be $k_0$, which evaluates to an expected value of $\langle \, p \, \rangle = \hbar k_0$.

Now, recall that the uncertainty $\Delta x$ is defined as $\Delta x^2 = \langle x^2 \rangle - \langle x \rangle^2$. This means we now have to calculate $\langle x^2 \rangle$. Recall the defining equation:

$$
\langle \, x^2 \, \rangle = \int_{-\infty}^{+\infty} dx \, \left| \psi(x) \right|^2 \, x^2\\
\langle \, x^2 \, \rangle = N^2  \, \int_{-\infty}^{+\infty} dx  \, \exp{\left(-2\frac{(x-x_0)^2}{a^2} \right)}  \, x^2\\
$$

By following the same steps, we will get to the following:

$$
\langle \, x^2 \, \rangle = N^2  \, \int_{-\infty}^{+\infty} dx  \, \exp{\left(-2\frac{(x-x_0)^2}{a^2} \right)}  \, x^2\\
\langle \, x^2 \, \rangle = N^2  \, \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)}  \, (u+x_0)^2\\
$$

When we expand $(u+x_0)^2$, we will get $u^2+2ux_0+x_0^2$. The $x_0^2$ and $2ux_0$ terms we have already dealt with before; they will evaluate to $x_0^2\sqrt{\pi}$ and $0$ respectively. However, the $u^2$ term will be slightly trickier, so let us look into that in more detail:

$$
I = \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)}  \, u^2
$$

We will have to use integration by parts here:

$$
\bar{u} = u \qquad d\bar{v} = \exp{\left(-2\frac{u^2}{a^2} \right)}  \, u \, du\\
d\bar{u} = du \qquad \bar{v} = \int \exp{\left(-2\frac{u^2}{a^2} \right)}  \, u \, du\\
$$

We can evaluate $\bar{v}$ by applying the substitution $t = -2u^2/a^2 \Longrightarrow dt = -4\,u\,du/a^2$:

$$
\bar{v} = \int \exp{\left(-2\frac{u^2}{a^2} \right)}  \, u \, du\\
\bar{v} = \int \exp{\left(t \right)}  \, -\frac{a^2}{4} dt\\
\bar{v} = -\frac{a^2}{4}\,   e^t =  -\frac{a^2}{4} \, \exp{\left(\frac{-2u^2}{a^2} \right)}
$$

Hence, we get the following simplified form:

$$
I = u \cdot -\frac{a^2}{4} \, \exp{\left(\frac{-2u^2}{a^2} \right)} - \int_{-\infty}^{+\infty} du \exp{\left(\frac{-2u^2}{a^2} \right)}\\
I = u \cdot -\frac{a^2}{4} \, \exp{\left(\frac{-2u^2}{a^2} \right)} - \int_{-\infty}^{+\infty} du \exp{\left(\frac{-2u^2}{a^2} \right)}\\
I = -\frac{u\,a^2}{4} \exp{\left(\frac{-2u^2}{a^2} \right)} - \frac{a}{\sqrt{2}} \, \sqrt{\pi}
$$

Nearly forgot to apply limits:

$$
I =\left[ -\frac{u\,a^2}{4} \exp{\left(\frac{-2u^2}{a^2} \right)}\right]_{-\infty}^{+\infty} - \frac{a}{\sqrt{2}} \, \sqrt{\pi}\\
I =\left[ -\frac{u\,a^2}{4} \exp{\left(\frac{-2u^2}{a^2} \right)}\right]_{-\infty}^{+\infty} - \frac{a}{\sqrt{2}} \, \sqrt{\pi}
$$

Aha! The negative in the exponent, combined with the square on our variable, means that as we take the limit to infinity, we will always get $0$. Also, don't forget your $-a^2/4$ constant:

$$
I =\left[ -\frac{u\,a^2}{4} \exp{\left(\frac{-2u^2}{a^2} \right)}\right]_{-\infty}^{+\infty} + \frac{a^2}{4} \frac{a}{\sqrt{2}} \, \sqrt{\pi}\\
I = \frac{a^3}{4\sqrt{2}} \, \sqrt{\pi}
$$

Now, use this in the expectation value integral:

$$
\langle \, x^2 \, \rangle = N^2 \left[  \, \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)} u^2  + 2x_0 \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)} u + x_0^2 \int_{-\infty}^{+\infty} du  \, \exp{\left(-2\frac{u^2}{a^2} \right)} \right]\\
\langle \, x^2 \, \rangle = N^2 \left[  \frac{a^3}{4\sqrt{2}} \, \sqrt{\pi}  + 0 + x_0^2 \frac{a}{\sqrt{2}} \, \sqrt{\pi} \right]\\
\langle \, x^2 \, \rangle = N^2 \frac{a\sqrt{\pi}}{\sqrt{2}} \left[   \frac{a^2}{4} + x_0^2 \right]\\
\langle \, x^2 \, \rangle = \frac{a^2}{4} + x_0^2
$$

Substituting this into our $\Delta x^2$ equation:

$$
\Delta x^2 = \langle x^2 \rangle - \langle x \rangle^2\\
\Delta x^2 = \frac{a^2}{4} + x_0^2 - x_0^2\\
\Delta x^2 = \frac{a^2}{4}\\
$$

Taking the square root to acquire the uncertainty:

$$
\Delta x^2 = \frac{a^2}{4}\\
\Delta x = \frac{a}{2}\\
$$

Now, I want to jump ahead of the train. Instead of calculating $\Delta p$, I have looked at the probability distribution for both $k$ and $x$. I saw that we get very sharp peaks for both of them, which to me signals that this is the most efficient way to pack information (which is how photons do it), meaning $\Delta p \Delta x \geq \hbar / 2$ would be right at its limit.

From that assumption, we can work out the following:

$$
\Delta x \Delta p \geq \frac{\hbar}{2}\\
\Delta p \geq \frac{\hbar}{2} \frac{2}{a}\\
\Delta p \geq \frac{\hbar}{a}
$$

Lastly, let's look at the shape of the wavefunction as $a \to 0$. Well, since this is a Gaussian, the peak will elongate vertically and shrink horizontally, taking up less "space". What does this mean for $\tilde{\psi}(k)$? Since this acts slightly like the inverse, this will mean that the distribution becomes wider and less concentrated around a certain value. As we take $a \to +\infty$, $\Delta x$ should increase massively, while $\Delta p$ should fall, satisfying the uncertainty relation.

## Question 7

We are finally onto the next question! Consider the wavefunction

$$
\psi_7(x) =
\begin{cases}
N & -\frac{a}{2} \leq x \leq \frac{a}{2}\\
0 & \text{otherwise}
\end{cases}
$$

which is a step function centered around the origin. The function behaves properly, up until we try to act on it with the momentum operator $\hat{p}$, at which point it becomes divergent.

### (a): Normalisation constant and uncertainty

To determine the normalisation constant for this wave function, the integral over all probability density should equal 1:

$$
\int_{-a/2}^{a/2} dx \, \left| \psi(x) \right|^2 = 1\\
\int_{-a/2}^{a/2} dx \, N^2 = 1\\
N^2 \, \left[x\right]_{-a/2}^{a/2} = 1\\
N^2 \, \left[\frac{a}{2} +\frac{a}{2} \right] = 1\\
N^2 \, a= 1\\
$$

Rearranging for $N$, we get:

$$
N^2 \, a= 1\\
N  = \frac{1}{\sqrt{a}}\\
$$

Additionally, we are asked to calculate the uncertainty $\Delta x$:

$$
\Delta x^2 = \langle x^2 \rangle - \langle x \rangle^2\\
\Delta x^2 = \int_{-a/2}^{a/2} dx \, \left|\psi(x)\right|^2 x^2 - \left[\int_{-a/2}^{a/2} dx\, \left|\psi(x)\right|^2 x \right]^2\\
\Delta x^2 = \int_{-a/2}^{a/2} dx \, N^2 x^2 - \left[\int_{-a/2}^{a/2} dx\, N^2 x \right]^2\\
$$

This then further simplifies to:

$$
\Delta x^2 = \int_{-a/2}^{a/2} dx \, N^2 x^2 - \left[\int_{-a/2}^{a/2} dx\, N^2 x \right]^2\\
\Delta x^2 = \frac{N^2}{3} \left[x^3\right]_{-a/2}^{a/2} - \left[ \frac{N^2}{2} \left[x^2\right]_{-a/2}^{a/2}\right]^2\\
\Delta x^2 = \frac{N^2}{3} \left[x^3\right]_{-a/2}^{a/2} - \left[ \frac{N^2}{2} \left[x^2\right]_{-a/2}^{a/2}\right]^2\\
\Delta x^2 = \frac{N^2a^3}{12}
$$

Applying $N^2=\frac{1}{a}$:

$$
\Delta x^2 = \frac{N^2a^3}{12}\\
\Delta x^2 = \frac{a^2}{12}\\
\Delta x = \frac{a\sqrt{3}}{6}\\
$$

### (b): Expectation values for momentum

Now, use $\tilde{\psi}(k)$ found earlier to calculate $\langle p \rangle$ and $\langle p^2 \rangle$.

Recall:

$$
\tilde{\psi}(k) = \frac{2N\sin{(ak / 2)}}{k\sqrt{2\pi}} \\
\tilde{\psi}(k) = \frac{2\sin{(ak / 2)}}{k\sqrt{2a\pi}} \\
$$

We can then find the expected values for $k$:

$$
\langle k \rangle  = \int_{-\infty}^{+\infty} dk \, \left|\tilde{\psi}(k)\right|^2 k \\
\langle k \rangle  = \int_{-\infty}^{+\infty} dk \, \frac{2\sin{(ak / 2)}}{k^2\sqrt{2a\pi}}^2 k \\
\langle k \rangle  = \int_{-\infty}^{+\infty} dk \, \frac{2\sin^2{(ak / 2)}}{k\,a\pi} \\
\langle k \rangle  = \frac{2}{a\pi} \int_{-\infty}^{+\infty} dk \, \frac{\sin^2{(ak / 2)}}{k} \\
$$

Before applying ugly trig identities, let's look at even/odd parities. Since $k$ is odd, this whole function becomes odd, meaning that it will evaluate to $0$.

Hence, $\langle k \rangle = 0$.

Now, take a look at $\langle k^2 \rangle$; the $k^2$ factor will cancel out the denominator:

$$
\langle k^2 \rangle  = \frac{2}{a\pi} \int_{-\infty}^{+\infty} dk \, \sin^2{(ak / 2)} \\
$$

And again before applying identities, we know the answer WILL be in terms of sinusoidal functions. But those will not converge, meaning this will be $\pm \infty$.
Overall, $\langle k^2 \rangle = \infty$.

What must be true of the large-$k$ behaviour of $\tilde{\psi}(k)$ to ensure that $\langle p^2 \rangle$ is finite? It has to not be made up of an infinite number of waves to resolve the discontinuity.

# Conclusion

With that, Problem Sheet 2 comes to an end.
