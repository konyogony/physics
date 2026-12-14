---
title: Operators
order: 3
---

# Operators and the Schrodinger equation

This page will focus on [Lecture 5](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2013/resources/lecture-5/) which introduces us to operators and the Schrodinger equation.

I like to think of operators as transformations. They are tools which act on objects, to give a different object. They basically scramble the information in a very specific way.
We can also think of operators as matrices, and objects as vectors: $\mathbf{M}\,\vec{v}_1=\vec{v}_2$.

Previousely, we have already disuccessed one such operator -- the momentum operator $\hat{p} = -i\hbar\partial_x$. And we saw that when this operator acts on the wave function $\psi(x)$, we get back $\hbar k \cdot \psi(x)$.
Well, this is a very special case which is reserved for only certain functions. Using the linear algebra approach we can make the correlation that this is a sort-of eigenvector/eignevalue sitution: $\mathbf{M}\vec{v}=\lambda \vec{v}$. In our case, the eigenfunction is $\psi(x)$, since it remains the same only to be scaled up or down by some constant, eigenvalue, of $\hbar k$.
We can generalise this in terms of operators the following way: the operator $\hat{O}$ acted upon an eigenfunction $f_a(x)$ will give us the eigenvalue $a$ with the relation $\hat{O}f_a(x)=a\,f_a(x)$.

Just like with fourier transforms, we can compose any normalisable and continous wave-function $\psi(x)$ using only a linear combination of eigenfunctions $\psi_n(x)$, represented as $\psi(x) = \sum c_n \psi_n(x)$ where $c_n$ is the complex eigenvalue. If we take the modulus squared $\left|c_n\right|^2$ of this constant, we will get the probability density of getting that specific state $\psi_n(x)$.

Additionally, there is a family of operators which are classified as **linear** operators. This means they have the distributive property where $\hat{O}\left(\alpha\,  f(x)+ \beta\,  g(x)\right) = \alpha\, \hat{O}f(x) + \beta\, \hat{O}g(x)$. But also, just like matrices, operators are not commutative, meaning the order matters: $(\hat{x}\hat{p})\,f(x) \neq (\hat{p}\hat{x})\,f(x)$.
We can also take the diffference between these two orders to get the commutator operation, commonly written as $[\hat{k},\hat{j}]f(x) = (\hat{k}\hat{j}-\hat{j}\hat{k})f(x)$. We can then compute $[\hat{x},\hat{p}]\psi(x)$ where $\psi(x) = Ne^{ikx}$:

$$
[\hat{x},\hat{p}]\psi(x) = (\hat{x}\hat{p}-\hat{p}\hat{x})\psi(x)\\
[\hat{x},\hat{p}]\psi(x) = (\hat{x}\hat{p})\psi(x) - (\hat{p}\hat{x})\psi(x)\\
[\hat{x},\hat{p}]\psi(x) = (\hat{x}(\hat{p}\, Ne^{ikx})) - (\hat{p}(\hat{x}\, Ne^{ikx}))\\
[\hat{x},\hat{p}]\psi(x) = (\hat{x}(\hbar k Ne^{ikx}) - (\hat{p}(x Ne^{ikx})\\
[\hat{x},\hat{p}]\psi(x) = \hbar kx Ne^{ikx} - (-i\hbar \frac{\partial}{\partial x} \left[x Ne^{ikx}\right])\\
$$

As you can see, the term on the right gets messy quick, which furhter illustrates the non-commutatitvity.

$$
[\hat{x},\hat{p}]\psi(x) = \hbar kx Ne^{ikx} - (-i\hbar \frac{\partial}{\partial x} \left[x Ne^{ikx}\right])\\
[\hat{x},\hat{p}]\psi(x) = \hbar kx Ne^{ikx}  + i\hbar \left(Ne^{ikx} + xikNe^{ikx} \right)\\
[\hat{x},\hat{p}]\psi(x) = \hbar kx Ne^{ikx}  + i\hbar Ne^{ikx} + xi^2 \hbar kNe^{ikx}\\
[\hat{x},\hat{p}]\psi(x) = i\hbar Ne^{ikx}\\
[\hat{x},\hat{p}]\psi(x) = i\hbar \psi(x)\\
$$

More importantly, we didn't need this exact wavefunction, it could've been any $\psi(x)$. This essentially proves the uncertainty principle, since $i\hbar$ is clearly not zero we are not able to find the momentum and position at the same time -- it even gives us a complex value!

Before we talk about energy, we have to understand the general representation of a wave. We can say that a wave with wavenumber $k$ and angular frequency $\omega$ can be represented as $\exp{\left(i(kx-\omega t)\right)}$ or $\exp{\left(i(\vec{k}\cdot \vec{x} -\omega t)\right)}$ if we are working with vectors. We can now recall that the momentum can be written as $p=\hbar k$, while energy as $E=\hbar \omega$. Well, if momentum is extracted from the exponent using $\partial_x$, we can do the same for energy with $\partial_t$!

$$
\frac{\partial}{\partial t} e^{i(kx-\omega t)} =  -\omega i e^{i(kx - \omega t)}
$$

Which means that we can write the energy operator $\hat{E}$ as $i\hbar \partial_t$, notice the negative sign is gone because of the already existing negative in the exponent.

We can also say that any particle in a system would have the total energy (hamiltonian) of $p^2/2m + V(x)$, with the terms representing the kinetic and potential energy respectively. We can then convert this into the operator notation:

$$
\hat{H} = \frac{\hat{p}^2}{2m} + V(\hat{x})\\
\hat{H} = \frac{-\hbar^2}{2m} \frac{\partial^2}{\partial x^2} + V(x)\\
$$

You might now see where this is leading to, but we can say that we can act on a wavefunction $\psi(x)$ with the hamiltonian operator $\hat{H}$ to get the total energy $E$ of wavefunction: $\hat{H}\psi(x) = E\psi(x)$ (notice how $E$ is also an eigenvalue).
That exact statement is the time-independant Schrodinger equation! But what makes this really cool is the leap we can make to make it time-dependant -- replace $E$ with $\hat{E}$:

$$
\hat{H}\psi(x) = \hat{E}\psi(x)\\
\left(\frac{-\hbar^2}{2m} \frac{\partial^2}{\partial x^2} + V(x)\right)\psi(x) = \left(i\hbar \frac{\partial}{\partial t}\right)\psi(x)\\
\frac{-\hbar^2}{2m} \frac{\partial^2 \psi(x)}{\partial x^2} + V(x)\, \psi(x) = i\hbar\,\frac{\partial \psi(x) }{\partial t}\\
$$

Then, if we want to expand this to more than one dimension, we can replace the $\partial_x^2$ term with the laplacian operator $\nabla^2$!! This then gives us:

$$
\boxed{
\frac{-\hbar^2}{2m} \nabla^2 \psi + V\cdot \psi = i\hbar\,\frac{\partial \psi}{\partial t}\\
}
$$
