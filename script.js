const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);
let quizReady = false;

const viewElements = [
  $("#home"),
  $(".stats"),
  $("#subjects"),
  $("#modules"),
  $("#quiz"),
  $("#practice"),
  $("#games"),
  $(".why"),
  $("#contact")
];
const viewIds = ["home", "subjects", "modules", "quiz", "practice", "games"];

function showView(viewId) {
  if (!viewIds.includes(viewId)) viewId = "home";
  viewElements.forEach((element) => element.classList.add("view-hidden"));

  if (viewId === "home") {
    $("#home").classList.remove("view-hidden");
    $(".stats").classList.remove("view-hidden");
    $(".why").classList.remove("view-hidden");
    $("#contact").classList.remove("view-hidden");
  } else {
    $(`#${viewId}`).classList.remove("view-hidden");
  }

  $$("#navLinks a").forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${viewId}`);
  });
  if (viewId === "quiz" && quizReady) startQuiz();
  window.scrollTo({ top: 0, behavior: "auto" });
}

function navigateTo(viewId) {
  showView(viewId);
  if (location.hash !== `#${viewId}`) {
    history.pushState(null, "", `#${viewId}`);
  }
}

$("#menuToggle").addEventListener("click", () => {
  const open = $("#navLinks").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
});

$$('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const viewId = link.getAttribute("href").slice(1);
    if (!viewIds.includes(viewId)) return;
    event.preventDefault();
    $("#navLinks").classList.remove("open");
    $("#menuToggle").setAttribute("aria-expanded", "false");
    navigateTo(viewId);
  });
});

window.addEventListener("popstate", () => {
  showView(location.hash.slice(1));
});
showView(location.hash.slice(1) || "home");

const syllabus = {
  1: {
    code: "BSC101",
    title: "Applied Mathematics – I",
    intro: "Six modules following the Mumbai University First Year Engineering NEP 2020 syllabus.",
    modules: [
      {
        name: "Complex Numbers",
        focus: "Use algebra, forms and De Moivre's theorem to work with complex numbers.",
        topics: [
          {
            title: "Review and algebra of complex numbers",
            explanation: "A complex number is z = a + bi, where a is the real part and b is the imaginary part. The conjugate is a − bi and the modulus is |z| = √(a² + b²).",
            formula: "z = a + bi · z̄ = a − bi · |z| = √(a² + b²)",
            examples: [
              "z = 3 + 4i: Re(z) = 3, Im(z) = 4, |z| = √(3² + 4²) = 5.",
              "(2 + 3i) + (4 − i) = 6 + 2i. Multiply: (2 + 3i)(4 − i) = 8 − 2i + 12i − 3i² = 11 + 10i."
            ]
          },
          {
            title: "Cartesian, polar and exponential forms",
            explanation: "Cartesian form is a + bi. Polar form uses r and θ, and exponential form uses e^(iθ).",
            formula: "z = a + bi = r(cos θ + i sin θ) = re^(iθ)",
            examples: [
              "For z = 1 + i, r = √2 and θ = π/4. Hence z = √2(cos π/4 + i sin π/4) = √2e^(iπ/4).",
              "For z = 2(cos π/3 + i sin π/3), Cartesian form is 2(1/2 + i√3/2) = 1 + i√3."
            ]
          },
          {
            title: "De Moivre's theorem",
            explanation: "For integer n, powers of a complex number in polar form are obtained by multiplying the argument by n.",
            formula: "[r(cos θ + i sin θ)]^n = r^n(cos nθ + i sin nθ)",
            examples: [
              "(cos 20° + i sin 20°)^3 = cos 60° + i sin 60° = 1/2 + i√3/2.",
              "(1 + i)^4: r = √2, θ = π/4, so (√2)^4(cos π + i sin π) = 4(−1) = −4."
            ]
          },
          {
            title: "Expansion of sin(nθ) and cos(nθ)",
            explanation: "De Moivre's theorem gives expansions in powers of sin θ and cos θ. The binomial theorem is used to separate real and imaginary parts.",
            formula: "(cos θ + i sin θ)^n = cos nθ + i sin nθ",
            examples: [
              "For n = 3, (c + is)^3 = c³ + 3c²is + 3c(is)² + (is)³. Comparing parts gives cos 3θ = c³ − 3cs² and sin 3θ = 3c²s − s³.",
              "For n = 2, cos 2θ = cos²θ − sin²θ and sin 2θ = 2 sin θ cos θ."
            ]
          },
          {
            title: "Powers and roots of complex numbers",
            explanation: "An nth root has modulus r^(1/n). All n roots are found by adding 2πk/n to the argument.",
            formula: "z^(1/n) = r^(1/n)[cos((θ + 2πk)/n) + i sin((θ + 2πk)/n)], k = 0,…,n−1",
            examples: [
              "Find the square roots of i. Write i = cos(π/2) + i sin(π/2). Roots are cos(π/4) + i sin(π/4) and cos(5π/4) + i sin(5π/4).",
              "Find (−8)^(1/3). Write −8 = 8(cos π + i sin π). The roots are 2(cos(π/3 + 2πk/3) + i sin(...)), k = 0,1,2."
            ]
          }
        ],
        selfLearning: [
          {
            title: "Basic concepts of complex numbers",
            explanation: "Build fluency with i² = −1, conjugates, modulus, argument and the geometric meaning of complex numbers.",
            practice: "For z = −3 + 4i, find |z| and z̄."
          },
          {
            title: "Complex numbers in electrical circuits",
            explanation: "Impedance is represented by complex numbers: R + jX. Current and voltage phasors use magnitude and phase.",
            practice: "A circuit has impedance Z = 3 + j4 Ω. Find |Z|."
          }
        ]
      },
      {
        name: "Hyperbolic Functions & Logarithms",
        focus: "Understand complex circular functions, hyperbolic functions and logarithms.",
        topics: [
          {
            title: "Circular functions of complex numbers",
            explanation: "Sine and cosine are extended from real angles to complex arguments using exponential definitions.",
            formula: "sin z = (e^(iz) − e^(−iz))/(2i) · cos z = (e^(iz) + e^(−iz))/2",
            examples: [
              "Using e^(ix) = cos x + i sin x, verify that cos z and sin z agree with their real-angle definitions when z is real.",
              "For z = x + iy, cos z = cos x cosh y − i sin x sinh y."
            ]
          },
          {
            title: "Hyperbolic and inverse hyperbolic functions",
            explanation: "Hyperbolic sine and cosine are combinations of exponential functions. Their inverse functions are logarithmic expressions.",
            formula: "sinh x = (e^x − e^(−x))/2 · cosh x = (e^x + e^(−x))/2 · sinh⁻¹ x = ln(x + √(x² + 1))",
            examples: [
              "sinh 0 = 0 and cosh 0 = 1.",
              "sinh⁻¹ 3 = ln(3 + √10)."
            ]
          },
          {
            title: "Inverse circular functions",
            explanation: "Inverse circular functions give an angle whose sine, cosine or tangent has a specified value. Complex inverse functions are expressed with logarithms.",
            formula: "sin⁻¹ z = −i ln(iz + √(1 − z²))",
            examples: [
              "sin⁻¹(1/2) = π/6 for the principal real value.",
              "tan⁻¹ 1 = π/4."
            ]
          },
          {
            title: "Separation of real and imaginary parts",
            explanation: "Substitute z = x + iy and use exponential or trigonometric identities to separate the result into u(x,y) + iv(x,y).",
            formula: "e^(x+iy) = e^x(cos y + i sin y)",
            examples: [
              "e^(2+3i) = e²(cos 3 + i sin 3).",
              "sin(x + iy) = sin x cosh y + i cos x sinh y."
            ]
          },
          {
            title: "Logarithm of a complex number",
            explanation: "A complex logarithm has infinitely many values because the argument can differ by 2π.",
            formula: "Log z = ln r + i(θ + 2πk), k ∈ ℤ",
            examples: [
              "For z = 1 + i, r = √2 and θ = π/4, so Log z = ln √2 + i(π/4 + 2πk).",
              "For z = −1, Log z = i(π + 2πk)."
            ]
          }
        ],
        selfLearning: [
          {
            title: "Applications in electrical circuits",
            explanation: "Use complex impedance Z = R + jX and admittance Y = 1/Z. Magnitude gives opposition; argument gives phase.",
            practice: "For Z = 8 + j6 Ω, find |Z|."
          }
        ]
      },
      {
        name: "Partial Differentiation",
        focus: "Study changes in functions of two or three variables.",
        topics: [
          {
            title: "Functions of two and three variables",
            explanation: "A function f(x,y) has two independent variables. A function f(x,y,z) has three. Partial derivatives treat all other variables as constants.",
            formula: "f_x = ∂f/∂x · f_y = ∂f/∂y",
            examples: [
              "For f(x,y) = x²y + 3y, f_x = 2xy and f_y = x² + 3.",
              "For f(x,y,z) = x²y + yz², f_x = 2xy, f_y = x² + z² and f_z = 2yz."
            ]
          },
          {
            title: "First and higher-order partial derivatives",
            explanation: "Higher partial derivatives differentiate again. Mixed derivatives are equal when the function is sufficiently smooth.",
            formula: "f_xx = ∂²f/∂x² · f_xy = ∂²f/(∂y∂x) · f_xy = f_yx",
            examples: [
              "For f = x³y², f_x = 3x²y², f_xx = 6xy².",
              "For f = x²y, f_xy = 2x and f_yx = 2x."
            ]
          },
          {
            title: "Differentiation of composite functions",
            explanation: "Use the chain rule when variables themselves depend on another variable.",
            formula: "dz/dt = (∂z/∂x)(dx/dt) + (∂z/∂y)(dy/dt)",
            examples: [
              "If z = x² + y², x = t and y = 2t, then dz/dt = 2x(1) + 2y(2) = 2t + 8t = 10t.",
              "If z = xy, x = t² and y = t, dz/dt = y(2t) + x(1) = 2t² + t² = 3t²."
            ]
          },
          {
            title: "Euler's theorem for homogeneous functions",
            explanation: "A function is homogeneous of degree n if scaling every independent variable by t scales the function by t^n. Euler's theorem relates the function to its partial derivatives.",
            formula: "x f_x + y f_y = n f",
            examples: [
              "For f = x² + xy, degree 2: x f_x + y f_y = x(2x+y)+y(x)=2x²+2xy=2f.",
              "For f = x³/y, degree 2: x f_x + y f_y = 3x³/y − x³/y = 2f."
            ]
          },
          {
            title: "Deductions from Euler's theorem",
            explanation: "Differentiating Euler's equation gives identities involving second-order partial derivatives.",
            formula: "x²f_xx + 2xyf_xy + y²f_yy = n(n−1)f",
            examples: [
              "For f = x² + xy (n = 2), the deduction gives x²(2)+2xy(1)+y²(0)=2f.",
              "For f = x³/y (n = 2), substitution verifies the second-order identity."
            ]
          }
        ],
        selfLearning: [
          {
            title: "Total differentials and implicit functions",
            explanation: "The total differential is dz = z_x dx + z_y dy. For F(x,y)=0, implicit differentiation gives dy/dx = −F_x/F_y.",
            practice: "For z = x²y, find dz."
          },
          {
            title: "Euler's theorem with three variables",
            explanation: "For a homogeneous function f(x,y,z) of degree n, x f_x + y f_y + z f_z = n f.",
            practice: "Verify Euler's theorem for f = x²y + y²z."
          }
        ]
      },
      {
        name: "Applications & Successive Differentiation",
        focus: "Apply derivatives to optimisation and repeated differentiation.",
        topics: [
          {
            title: "Maxima and minima of two variables",
            explanation: "Stationary points satisfy f_x = 0 and f_y = 0. Use r = f_xx, s = f_xy and t = f_yy to classify the point.",
            formula: "r t − s² > 0 and r < 0: maximum · r t − s² > 0 and r > 0: minimum · r t − s² < 0: saddle",
            examples: [
              "For f = x² + y², f_x = 2x, f_y = 2y gives (0,0). Here r = t = 2, s = 0, so rt−s² = 4 > 0 and r > 0: minimum.",
              "For f = x² − y², (0,0) is a saddle because rt−s² = −4 < 0."
            ]
          },
          {
            title: "Successive differentiation",
            explanation: "Successive differentiation means finding f′, f″, f‴ and higher derivatives. The nth derivative is denoted f^(n).",
            formula: "D^n f(x) = d^n f/dx^n",
            examples: [
              "If y = x⁴, y′ = 4x³, y″ = 12x², y‴ = 24x.",
              "If y = e^(2x), y^(n) = 2^n e^(2x)."
            ]
          },
          {
            title: "Derivatives of standard functions",
            explanation: "Use standard derivative formulas for powers, exponential, logarithmic, trigonometric and inverse trigonometric functions.",
            formula: "D(x^n)=nx^(n−1) · D(e^x)=e^x · D(sin x)=cos x · D(cos x)=−sin x",
            examples: [
              "D(x⁵ sin x) = 5x⁴ sin x + x⁵ cos x.",
              "D(e^(3x) cos x) = e^(3x)(3 cos x − sin x)."
            ]
          },
          {
            title: "Leibnitz's theorem",
            explanation: "Leibnitz's theorem gives the nth derivative of a product using binomial coefficients.",
            formula: "(uv)^n = Σ C(n,r) u^(n−r) v^(r)",
            examples: [
              "For y = x²e^x, y″ = e^x(x² + 4x + 2).",
              "For y = x sin x, y″ = 2 cos x − x sin x."
            ]
          }
        ],
        selfLearning: [
          {
            title: "Jacobian of two and three variables",
            explanation: "A Jacobian is a determinant of first partial derivatives. It measures local scaling and change of variables.",
            practice: "For x = u², y = uv, find ∂(x,y)/∂(u,v)."
          },
          {
            title: "Lagrange's multiplier method",
            explanation: "For an extremum of f subject to g = 0, solve ∇f = λ∇g together with g = 0.",
            practice: "Maximise xy subject to x + y = 10."
          }
        ]
      },
      {
        name: "Matrices",
        focus: "Use matrix operations, rank and linear-system methods.",
        topics: [
          {
            title: "Inverse of a matrix",
            explanation: "A square matrix A is invertible if det(A) ≠ 0. The inverse satisfies AA⁻¹ = I.",
            formula: "A⁻¹ = adj(A)/det(A)",
            examples: [
              "For A = [[2,1],[3,4]], det(A)=5 and A⁻¹ = (1/5)[[4,-1],[-3,2]].",
              "Check AA⁻¹ = I."
            ]
          },
          {
            title: "Addition, multiplication and transpose",
            explanation: "Matrices add element by element. Multiplication uses rows by columns. The transpose interchanges rows and columns.",
            formula: "(AB)ᵀ = BᵀAᵀ",
            examples: [
              "[[1,2],[3,4]] + [[5,6],[7,8]] = [[6,8],[10,12]].",
              "[[1,2],[3,4]][[5],[6]] = [[17],[39]]."
            ]
          },
          {
            title: "Symmetric and skew-symmetric matrices",
            explanation: "A symmetric matrix satisfies Aᵀ = A. A skew-symmetric matrix satisfies Aᵀ = −A and its diagonal entries are zero.",
            formula: "Aᵀ = A · Aᵀ = −A",
            examples: [
              "[[2,3],[3,5]] is symmetric.",
              "[[0,2],[-2,0]] is skew-symmetric."
            ]
          },
          {
            title: "Hermitian, skew-Hermitian, unitary and orthogonal matrices",
            explanation: "Hermitian matrices equal their conjugate transpose. Unitary matrices satisfy A*A = I. Orthogonal matrices satisfy AᵀA = I.",
            formula: "A* = Āᵀ · A*A = I · AᵀA = I",
            examples: [
              "A real orthogonal matrix is [[0,1],[-1,0]].",
              "The 2×2 matrix [[1,0],[0,i]] is unitary."
            ]
          },
          {
            title: "Properties of matrices",
            explanation: "Matrix properties include associativity of multiplication, distributivity, transpose rules and the fact that multiplication is not generally commutative.",
            formula: "(AB)C = A(BC) · A(B+C)=AB+AC · AB ≠ BA in general",
            examples: [
              "For A = [[1,0],[0,2]], B = [[0,1],[1,0]], AB ≠ BA.",
              "The identity matrix I satisfies AI = IA = A."
            ]
          },
          {
            title: "Rank, echelon form and normal form",
            explanation: "The rank is the number of independent rows or columns. Row operations reduce a matrix to echelon form; normal form has an identity block.",
            formula: "rank(A) = number of non-zero rows in echelon form",
            examples: [
              "[[1,2],[2,4]] has rank 1 because the second row is twice the first.",
              "Reducing [[1,2,3],[2,4,6],[1,1,1]] to echelon form gives rank 2."
            ]
          },
          {
            title: "PAQ form for 3 × 3 matrices",
            explanation: "Find invertible P and Q so that PAQ is in normal form. This uses elementary row and column operations.",
            formula: "PAQ = [I_r 0; 0 0]",
            examples: [
              "A = [[1,0],[0,0]] already has PAQ normal form with r = 1.",
              "A = [[1,2],[2,4]] is reduced to [[1,0],[0,0]] by row and column operations."
            ]
          },
          {
            title: "Systems of linear equations",
            explanation: "Write AX = B. A system is consistent if solutions exist. The rank conditions determine unique, infinite or no solution.",
            formula: "Unique: rank(A)=rank([A|B])=n · Infinite: ranks equal < n · No solution: ranks differ",
            examples: [
              "x+y=3, x−y=1 gives x=2, y=1.",
              "x+y=2, 2x+2y=4 has infinitely many solutions."
            ]
          }
        ],
        selfLearning: [
          {
            title: "Inverse matrices in coding theory",
            explanation: "A matrix can encode a message and its inverse decodes it, provided the matrix is invertible.",
            practice: "If A = [[2,1],[3,4]], find A⁻¹."
          },
          {
            title: "Normal form and PAQ form for m × n matrices",
            explanation: "The method is the same for rectangular matrices: use row and column operations to obtain an identity block of size rank(A).",
            practice: "Find the rank of [[1,2,3],[2,4,6]]."
          }
        ]
      },
      {
        name: "Numerical Methods",
        focus: "Approximate roots and solutions of linear systems.",
        topics: [
          {
            title: "Newton–Raphson method",
            explanation: "Start with x₀ and iterate using the tangent line. The method requires f′(x) and a suitable initial estimate.",
            formula: "x_(n+1) = x_n − f(x_n)/f′(x_n)",
            formulaGuide: [
              "x_n is the current estimate.",
              "f(x_n) is the function value at that estimate.",
              "f′(x_n) is the slope at that estimate.",
              "x_(n+1) is the next, improved estimate."
            ],
            examples: [
              "For f(x)=x²−2, x₀=1.5: x₁=1.5−0.25/3=1.4167.",
              "Next, x₂ ≈ 1.414216, approaching √2."
            ]
          },
          {
            title: "Regula–Falsi method",
            explanation: "The false-position method joins two bracket endpoints by a chord and uses the chord's x-intercept as the next estimate.",
            formula: "x = (a f(b) − b f(a))/(f(b) − f(a))",
            formulaGuide: [
              "a and b are the two endpoints of the bracket.",
              "f(a) and f(b) are the function values at those endpoints.",
              "The fraction gives the x-coordinate of the chord's intersection with the x-axis."
            ],
            examples: [
              "For f(x)=x²−2 with a=1,b=2, x=(1·2−2·−1)/(2−(−1))=4/3.",
              "Retain the bracket endpoint whose function value has the opposite sign and repeat."
            ]
          },
          {
            title: "Gauss–Jacobi iteration",
            explanation: "Rearrange each equation for one unknown and update every unknown from the previous iteration.",
            formula: "x_i^(k+1) = (b_i − Σ(j≠i)a_ij x_j^(k))/a_ii",
            formulaGuide: [
              "i identifies the unknown being calculated.",
              "k is the previous iteration; k+1 is the new iteration.",
              "j ≠ i means all other unknowns.",
              "Every value on the right comes from the previous iteration.",
              "a_ii is the diagonal coefficient used for division."
            ],
            examples: [
              "For 4x+y=6, x+3y=5, start (0,0): x₁=1.5, y₁=1.6667.",
              "The next iteration uses x₁ and y₁ together to obtain x₂ and y₂."
            ]
          },
          {
            title: "Gauss–Seidel iteration",
            explanation: "Gauss–Seidel is like Jacobi, but each newly computed value is used immediately in the same iteration.",
            formula: "x_i^(k+1) = (b_i − Σ(j<i)a_ij x_j^(k+1) − Σ(j>i)a_ij x_j^(k))/a_ii",
            formulaGuide: [
              "i identifies the unknown being calculated.",
              "k+1 is the new value; k is the value from the previous iteration.",
              "j < i uses earlier unknowns already updated in this iteration.",
              "j > i uses later unknowns still from the previous iteration.",
              "a_ii is the diagonal coefficient used for division."
            ],
            examples: [
              "For 4x+y=6, x+3y=5, start (0,0): x₁=1.5, then y₁=(5−1.5)/3=1.1667.",
              "The next iteration gives x₂=(6−1.1667)/4=1.2083."
            ]
          }
        ],
        selfLearning: [
          {
            title: "Indeterminate forms and L'Hospital's rule",
            explanation: "For 0/0 or ∞/∞ limits, differentiate numerator and denominator separately, provided the conditions of the rule hold.",
            practice: "Evaluate lim(x→0) sin x/x."
          },
          {
            title: "Gauss elimination and Gauss–Jordan methods",
            explanation: "Gauss elimination produces an upper triangular system. Gauss–Jordan continues to reduced row echelon form.",
            practice: "Solve x+y=3, x−y=1 by elimination."
          }
        ]
      }
    ]
  },
  2: {
    code: "BSC201",
    title: "Applied Mathematics – II",
    intro: "Semester II modules follow the attached Mumbai University First Year Engineering NEP 2020 syllabus.",
    modules: [
      {
        name: "Differential Equations of First Order and First Degree",
        focus: "Recognise, classify and solve first-order differential equations.",
        topics: [
          {
            title: "Exact differential equations and integrating factors",
            explanation: "A differential equation M(x,y)dx + N(x,y)dy = 0 is exact when ∂M/∂y = ∂N/∂x. If it is not exact, an integrating factor may make it exact. An integrating factor is a function multiplied throughout the equation so that the new equation becomes exact.",
            formula: "M dx + N dy = 0 · ∂M/∂y = ∂N/∂x · ∫M dx + ∫(terms of N not containing x) dy = C",
            examples: [
              "Solve (2x+y)dx+(x+2y)dy=0. Here M=2x+y and N=x+2y. ∂M/∂y=1 and ∂N/∂x=1, so it is exact. Integrate M with respect to x: x²+xy. Then use the terms of N not containing x, which are 2y, giving y². Thus x²+xy+y²=C.",
              "Solve (x+y)dx+x dy=0. M=x+y, N=x. ∂M/∂y=1 and ∂N/∂x=1, so it is exact. Integrate M: x²/2+xy. The remaining term in N is 0. Therefore x²/2+xy=C."
            ],
            guide: {
              simple: "An exact equation is one that can be obtained by differentiating a single function.",
              steps: ["Write the equation as M dx + N dy = 0.", "Find ∂M/∂y and ∂N/∂x.", "If they are equal, the equation is exact.", "Integrate M with respect to x.", "Add the terms of N that do not contain x.", "Set the result equal to C."],
              remember: "Check exactness before trying to integrate."
            }
          },
          {
            title: "Linear equations, reducible linear equations and Bernoulli's equation",
            explanation: "A linear first-order equation has the form dy/dx + P(x)y = Q(x). Its solution uses an integrating factor IF = e^(∫P dx). Bernoulli's equation dy/dx + P(x)y = Q(x)y^n becomes linear after dividing by y^n and substituting v = y^(1−n).",
            formula: "dy/dx + P(x)y = Q(x) · IF = e^(∫P dx) · y(IF) = ∫Q(IF) dx + C",
            examples: [
              "Solve dy/dx + y = e^x. Here P=1, so IF=e^x. Then d/dx(ye^x)=e^(2x). Integrating gives ye^x=e^(2x)/2+C, hence y=e^x/2+Ce^(−x).",
              "Solve dy/dx+y=y²e^x. Divide by y²: y^(−2)y′+y^(−1)=e^x. Let v=y^(−1), so v′=−y^(−2)y′. Then −v′+v=e^x, or v′−v=−e^x. The integrating factor is e^(−x), giving v=−x+C e^x; therefore y=1/v."
            ],
            guide: {
              simple: "Linear equations are solved by one integrating factor. Bernoulli equations first become linear by a substitution.",
              steps: ["Write the equation in standard linear form.", "Identify P(x) and Q(x).", "Find IF = e^(∫P dx).", "Multiply the equation by IF.", "Recognise the left side as d/dx(y·IF).", "Integrate and solve for y."],
              remember: "For Bernoulli's equation, use v = y^(1−n)."
            }
          }
        ],
        selfLearning: [
          {
            title: "Applications to electrical and mechanical engineering",
            explanation: "First-order differential equations describe RC circuits, cooling, motion with resistance and other rate processes.",
            practice: "For an RC circuit, solve dV/dt + V/(RC) = 0."
          }
        ]
      },
      {
        name: "Linear Differential Equations with Constant Coefficients of Higher Order",
        focus: "Solve higher-order linear equations using complementary and particular functions.",
        topics: [
          {
            title: "Complementary function and particular integral",
            explanation: "For f(D)y = X, solve the auxiliary equation f(m)=0 to obtain the complementary function. The particular integral is found from the form of X. For constant coefficients, D means d/dx.",
            formula: "f(D)y = X · C.F. from f(m)=0 · P.I. = X/f(D)",
            examples: [
              "Solve (D²−3D+2)y=0. The auxiliary equation is m²−3m+2=0, giving m=1,2. Hence y=C₁e^x+C₂e^(2x).",
              "Solve (D²−3D+2)y=e^(3x). The particular integral is e^(3x)/[(3)²−3(3)+2]=e^(3x)/2. Therefore y=C₁e^x+C₂e^(2x)+e^(3x)/2."
            ],
            guide: {
              simple: "The complete solution has two parts: a complementary function and a particular integral.",
              steps: ["Replace D by m in the homogeneous equation.", "Solve the auxiliary equation.", "Write the complementary function.", "Identify the form of X.", "Use the operator formula to find the particular integral.", "Add both parts."],
              remember: "C.F. handles the homogeneous equation; P.I. handles the right-hand side."
            }
          },
          {
            title: "Method of variation of parameters",
            explanation: "Variation of parameters finds a particular integral when the standard trial forms are unsuitable. It uses the two independent complementary solutions and a determinant called the Wronskian.",
            formula: "y_p = −y₁∫(y₂X/W)dx + y₂∫(y₁X/W)dx · W = y₁y₂′ − y₂y₁′",
            examples: [
              "For y″+y=cosec x, C.F. is C₁cos x+C₂sin x. Here y₁=cos x, y₂=sin x and W=1. Then y_p=−cos x∫sin x·cosec x dx+sin x∫cos x·cosec x dx, which simplifies to −x cos x+sin x ln(sin x).",
              "For y″−y=e^x, the complementary solutions are e^x and e^(−x). The Wronskian is −2. Applying the variation-of-parameters formula gives a particular integral containing xe^x/2."
            ],
            guide: {
              simple: "Variation of parameters changes the constants in the complementary function into functions.",
              steps: ["Find y₁ and y₂ from the complementary function.", "Calculate W = y₁y₂′ − y₂y₁′.", "Use the formula for y_p.", "Integrate each term.", "Add y_p to the complementary function."],
              remember: "The equation must be written with coefficient of y″ equal to 1."
            }
          }
        ],
        selfLearning: [
          {
            title: "Cauchy's homogeneous and Legendre's equations",
            explanation: "Cauchy's equation uses x^kD^k terms and is converted to constant-coefficient form by x=e^z. Legendre's equation uses (ax+b)^k terms.",
            practice: "Convert x²y″+xy′−y=0 by putting x=e^z."
          },
          {
            title: "Applications of higher-order differential equations",
            explanation: "Higher-order equations model mechanical vibration, electrical circuits and systems with inertia and damping.",
            practice: "Write the equation for a mass-spring-damper system."
          }
        ]
      },
      {
        name: "Beta and Gamma Functions, Differentiation under Integral Sign",
        focus: "Use special functions and parameter differentiation to evaluate integrals.",
        topics: [
          {
            title: "Beta and Gamma functions",
            explanation: "The Gamma function extends factorials to real values. The Beta function is a two-parameter integral. They are connected by B(m,n)=Γ(m)Γ(n)/Γ(m+n).",
            formula: "Γ(n) = ∫₀^∞ e^(−x)x^(n−1)dx · Γ(n+1)=nΓ(n) · B(m,n)=∫₀¹ x^(m−1)(1−x)^(n−1)dx",
            examples: [
              "Γ(5)=4! =24.",
              "B(2,3)=Γ(2)Γ(3)/Γ(5)=1!·2!/4!=2/24=1/12."
            ],
            guide: {
              simple: "Gamma is a continuous factorial; Beta is a two-parameter integral.",
              steps: ["Identify whether the integral is Gamma or Beta.", "Write the exponent as n−1 or m−1 and n−1.", "Use Γ(n+1)=nΓ(n).", "Use B(m,n)=Γ(m)Γ(n)/Γ(m+n).", "Simplify factorial values."],
              remember: "Γ(n+1)=nΓ(n), but Γ(n) is not n! for every real n."
            }
          },
          {
            title: "Differentiation under the integral sign",
            explanation: "If an integral depends on a parameter a, differentiate the integrand with respect to a and then integrate. This is useful when the derivative is easier to evaluate.",
            formula: "d/da ∫ₐ^b f(x,a)dx = ∫ₐ^b ∂f/∂a dx",
            examples: [
              "Evaluate I(a)=∫₀^∞ e^(−ax)dx for a>0. I(a)=1/a. Differentiating gives I′(a)=−∫₀^∞ x e^(−ax)dx=−1/a².",
              "From I(a)=∫₀^∞ e^(−ax)dx=1/a, repeated differentiation gives ∫₀^∞ x^n e^(−ax)dx=n!/a^(n+1)."
            ],
            guide: {
              simple: "When limits are constant, move the derivative inside the integral.",
              steps: ["Write the integral as I(a).", "Differentiate the integrand with respect to a.", "Integrate the new expression.", "Use the result to obtain the required integral.", "Check that the limits are constant."],
              remember: "For constant limits, differentiate inside the integral."
            }
          }
        ],
        selfLearning: [
          {
            title: "Rectification of curves",
            explanation: "Arc length is found by integrating the square root of 1+(dy/dx)² in Cartesian form, or by suitable polar or parametric formulas.",
            practice: "Find the arc length of y=x² from x=0 to x=1."
          }
        ]
      },
      {
        name: "Multiple Integration-I",
        focus: "Evaluate double integrals and change their order or coordinate system.",
        topics: [
          {
            title: "Double integrals in Cartesian and polar coordinates",
            explanation: "A double integral adds a function over a two-dimensional region. In Cartesian coordinates use dx dy or dy dx. In polar coordinates use r dr dθ and include the extra factor r.",
            formula: "∫∫_R f(x,y) dA · dA = dx dy · dA = r dr dθ · x=r cos θ, y=r sin θ",
            examples: [
              "Evaluate ∫₀¹∫₀^x (x+y) dy dx. First integrate with respect to y: [xy+y²/2]₀^x=x²+x²/2=3x²/2. Then integrate x: ∫₀¹3x²/2 dx=1/2.",
              "Evaluate ∫₀^(π/2)∫₀^2 r² r dr dθ. Inner integral = [r⁴/4]₀²=4. Outer integral = ∫₀^(π/2)4 dθ=2π."
            ],
            guide: {
              simple: "A double integral is a repeated integral over a region.",
              steps: ["Sketch or identify the region.", "Choose Cartesian or polar coordinates.", "Write the limits for the inner variable.", "Integrate the inner integral.", "Integrate the outer integral."],
              remember: "Polar area element is r dr dθ, not just dr dθ."
            }
          },
          {
            title: "Change of order of integration",
            explanation: "Changing order means rewriting the same region with the variables in reverse order. The limits must be changed from the region, not by simply swapping the original limits.",
            formula: "∫ₐᵇ∫_{g(x)}^{h(x)} f dy dx = ∫_c^d∫_{p(y)}^{q(y)} f dx dy",
            examples: [
              "For 0≤x≤1 and 0≤y≤x, the region is below y=x. Reversing order gives y≤x≤1 and 0≤y≤1.",
              "For 0≤x≤2 and x²≤y≤4, the region is bounded by y=x² and y=4. Reversing order gives 0≤y≤4 and 0≤x≤√y."
            ],
            guide: {
              simple: "The region stays the same; only the order of integration changes.",
              steps: ["Sketch the region from the limits.", "Identify the boundary curves.", "For the new inner variable, find left/right or lower/upper bounds.", "Find the constant outer bounds.", "Rewrite the integral."],
              remember: "Always redraw the region when changing order."
            }
          }
        ],
        selfLearning: []
      },
      {
        name: "Multiple Integration-II",
        focus: "Evaluate triple integrals and use double integrals for area and mass.",
        topics: [
          {
            title: "Triple integrals in Cartesian, cylindrical and spherical coordinates",
            explanation: "A triple integral adds a function over a three-dimensional region. Cartesian uses dx dy dz. Cylindrical uses r dr dθ dz. Spherical uses ρ² sin φ dρ dφ dθ.",
            formula: "∫∫∫ f dV · dV = dx dy dz · dV = r dr dθ dz · dV = ρ² sin φ dρ dφ dθ",
            examples: [
              "Evaluate ∫₀¹∫₀¹∫₀¹ (x+y+z) dz dy dx. The integral is 3/2.",
              "For a cylinder of radius 2 and height 3, volume is ∫₀^(2π)∫₀²∫₀³ r dz dr dθ=12π."
            ],
            guide: {
              simple: "A triple integral is a repeated integral over a solid.",
              steps: ["Identify the solid.", "Choose Cartesian, cylindrical or spherical coordinates.", "Write the limits.", "Integrate from the innermost variable outward.", "Include the coordinate Jacobian."],
              remember: "Cylindrical has factor r; spherical has factor ρ² sin φ."
            }
          },
          {
            title: "Area and mass by double integrals",
            explanation: "Area is obtained by integrating 1 over a region. Mass is obtained by integrating surface density over the region.",
            formula: "Area = ∫∫_R dA · Mass = ∫∫_R ρ(x,y) dA",
            examples: [
              "Area of 0≤x≤1 and 0≤y≤x is ∫₀¹∫₀^x dy dx=1/2.",
              "If density ρ=x+y over 0≤x≤1, 0≤y≤1, mass is ∫₀¹∫₀¹(x+y)dy dx=1."
            ],
            guide: {
              simple: "Integrate 1 for area; integrate density for mass.",
              steps: ["Sketch the region.", "Choose the integration order.", "Write limits.", "For area, integrate 1.", "For mass, multiply by density before integrating."],
              remember: "The area element is dA."
            }
          }
        ],
        selfLearning: [
          {
            title: "Applications of triple integrals",
            explanation: "Triple integrals find volume, mass and other physical quantities for three-dimensional regions.",
            practice: "Find the volume of a sphere of radius 2 using spherical coordinates."
          }
        ]
      },
      {
        name: "Numerical Solution of Ordinary Differential Equations and Numerical Integration",
        focus: "Approximate solutions of differential equations and definite integrals.",
        topics: [
          {
            title: "Euler, Modified Euler and Runge–Kutta fourth-order methods",
            explanation: "These methods approximate y(x) for dy/dx=f(x,y). Euler uses a tangent step, Modified Euler improves it by averaging slopes, and RK4 uses four slopes.",
            formula: "Euler: y_(n+1)=y_n+h f(x_n,y_n) · RK4: k₁=h f(x_n,y_n), k₂=h f(x_n+h/2,y_n+k₁/2), k₃=h f(x_n+h/2,y_n+k₂/2), k₄=h f(x_n+h,y_n+k₃)",
            examples: [
              "For dy/dx=x+y, y(0)=1 and h=0.1, Euler gives y₁=1+0.1(0+1)=1.1.",
              "For the same problem, Modified Euler first predicts y*=1.1, then uses the average slope (1+1.2)/2=1.1, giving y₁=1.11."
            ],
            guide: {
              simple: "Each method takes a step forward using the slope of the differential equation.",
              steps: ["Write dy/dx=f(x,y).", "Choose x₀, y₀ and step size h.", "Calculate the required slopes.", "Apply the selected formula.", "Repeat for the next step."],
              remember: "RK4 is usually more accurate than Euler for the same step size."
            }
          },
          {
            title: "Trapezoidal, Simpson's 1/3 and Simpson's 3/8 rules",
            explanation: "Numerical integration approximates a definite integral by dividing the interval and fitting simple curves. Trapezoidal uses straight lines, Simpson's 1/3 uses parabolas, and Simpson's 3/8 uses cubic sections.",
            formula: "Trapezoidal: h/2[y₀+y_n+2Σy_i] · Simpson 1/3: h/3[y₀+y_n+4Σodd y_i+2Σeven y_i] · Simpson 3/8: 3h/8[y₀+y_n+3Σ(non-multiple-of-3)y_i+2Σ(multiple-of-3)y_i]",
            examples: [
              "For ∫₀¹ x² dx with h=0.25, the trapezoidal rule gives approximately 0.34375.",
              "With h=0.25, Simpson's 1/3 rule gives approximately 0.333333, which is the exact value.",
              "Simpson's 3/8 rule requires a number of subintervals divisible by 3. For a suitable interval, apply the 3/8 weights to the function values."
            ],
            guide: {
              simple: "Divide the interval into equal parts and combine the function values with weights.",
              steps: ["Find h=(b−a)/n.", "Create x-values and y-values.", "Choose the rule.", "Multiply odd/even values by the required weights.", "Add and multiply by the outside factor."],
              remember: "Simpson's 1/3 needs an even number of subintervals."
            }
          }
        ],
        selfLearning: []
      }
    ]
  }
};

function formatFormulaNotation(formula) {
  return formula
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/Σ\(([^)]+)\)/g, "Σ<sub>$1</sub>")
    .replace(/_([a-zA-Z0-9]+|\([^)]*\))/g, (_, value) => `<sub>${value.replace(/[()]/g, "")}</sub>`)
    .replace(/\^\(([^)]+)\)/g, "<sup>$1</sup>")
    .replace(/\^([a-zA-Z0-9]+)/g, "<sup>$1</sup>");
}

function formatWorkedExample(example) {
  return formatFormulaNotation(example).replace(/\.\s+/g, ".<br>");
}

const learningGuides = {
  "Review and algebra of complex numbers": {
    simple: "A complex number has a real part and an imaginary part. Treat i as a symbol with i² = −1.",
    steps: ["Write the number as a + bi.", "Identify a and b.", "Use i² = −1 when simplifying products.", "For conjugate, change the sign of bi; for modulus, use √(a² + b²)."],
    remember: "Addition and subtraction combine like terms. Multiplication uses the distributive law."
  },
  "Cartesian, polar and exponential forms": {
    simple: "The same complex number can be written as a point, a distance-and-angle, or an exponential.",
    steps: ["For Cartesian form, identify (a,b).", "Find r = √(a² + b²).", "Find θ from tan θ = b/a, checking the quadrant.", "Write r(cos θ + i sin θ) or re^(iθ)."],
    remember: "Polar and exponential forms describe the same point as Cartesian form."
  },
  "De Moivre's theorem": {
    simple: "De Moivre's theorem makes powers of complex numbers easier by multiplying the angle.",
    steps: ["Write the number in polar form r(cos θ + i sin θ).", "Keep r and raise it to the power n.", "Multiply the angle by n.", "Use cos(nθ) and sin(nθ) to get the answer."],
    remember: "The modulus is raised to n; the argument is multiplied by n."
  },
  "Expansion of sin(nθ) and cos(nθ)": {
    simple: "Expand the polar power using the binomial theorem, then compare real and imaginary parts.",
    steps: ["Write (cos θ + i sin θ)^n.", "Expand the bracket by the binomial theorem.", "Replace i², i³ and higher powers by their values.", "Compare real terms for cos(nθ) and imaginary terms for sin(nθ)."],
    remember: "Real terms give cos(nθ); imaginary terms give sin(nθ)."
  },
  "Powers and roots of complex numbers": {
    simple: "For a power, multiply the angle. For an nth root, divide the angle and list all n roots.",
    steps: ["Write z in polar form.", "For a power, multiply θ by n.", "For a root, take r^(1/n).", "Add 2πk to θ before dividing by n.", "Use k = 0,1,…,n−1 for all roots."],
    remember: "An nth root has exactly n different answers."
  },
  "Circular functions of complex numbers": {
    simple: "Circular functions are extended from real angles to complex arguments using exponential definitions.",
    steps: ["Write z = x + iy.", "Use sin z and cos z exponential definitions.", "Separate exponential factors.", "Use e^(iy) = cos y + i sin y to simplify."],
    remember: "When z is real, the complex definitions give the usual sine and cosine."
  },
  "Hyperbolic and inverse hyperbolic functions": {
    simple: "Hyperbolic functions are combinations of e^x and e^(−x), just as trigonometric functions are combinations of complex exponentials.",
    steps: ["Identify whether the function is sinh or cosh.", "Use the defining exponential formula.", "Substitute the value of x.", "For an inverse, use its logarithmic expression."],
    remember: "sinh 0 = 0 and cosh 0 = 1."
  },
  "Inverse circular functions": {
    simple: "An inverse circular function asks for the angle whose sine, cosine or tangent has a given value.",
    steps: ["Identify the given circular function.", "Use the principal-value range.", "Find the standard angle.", "For complex values, use the logarithmic formula."],
    remember: "Inverse functions give angles, not ratios."
  },
  "Separation of real and imaginary parts": {
    simple: "Substitute z = x + iy and simplify until the answer has the form u(x,y) + iv(x,y).",
    steps: ["Replace z by x + iy.", "Use the relevant exponential or trigonometric identity.", "Group all terms without i.", "Group all terms with i.", "Write the result as u + iv."],
    remember: "The real part is u; the imaginary part is v, without i."
  },
  "Logarithm of a complex number": {
    simple: "A complex logarithm uses the modulus and the argument of the number.",
    steps: ["Write z in polar form.", "Find r = |z|.", "Find the principal argument θ.", "Write ln r + i(θ + 2πk)."],
    remember: "The argument can differ by 2π, so a complex logarithm is multivalued."
  },
  "Functions of two and three variables": {
    simple: "A partial derivative shows how a function changes when one variable changes and the other variables stay fixed.",
    steps: ["Identify the variable to differentiate.", "Treat every other variable as a constant.", "Apply ordinary differentiation rules.", "Write the answer as ∂f/∂x, ∂f/∂y or ∂f/∂z."],
    remember: "Only the chosen variable changes."
  },
  "First and higher-order partial derivatives": {
    simple: "A higher-order partial derivative means differentiating again, in the same or a different variable.",
    steps: ["Find the first derivative.", "Choose the next variable.", "Differentiate the first derivative.", "Use f_xy or f_yx for mixed derivatives."],
    remember: "For smooth functions, mixed derivatives f_xy and f_yx are equal."
  },
  "Differentiation of composite functions": {
    simple: "The chain rule adds the contribution from every variable that depends on the final variable.",
    steps: ["Identify z = f(x,y), with x and y depending on t.", "Find ∂z/∂x and ∂z/∂y.", "Find dx/dt and dy/dt.", "Use dz/dt = z_x dx/dt + z_y dy/dt."],
    remember: "Multiply each partial derivative by the rate of change of its variable."
  },
  "Euler's theorem for homogeneous functions": {
    simple: "Euler's theorem applies to homogeneous functions, where scaling all variables scales the function by a power.",
    steps: ["Check that f(tx,ty) = t^n f(x,y).", "Identify the degree n.", "Find f_x and f_y.", "Verify x f_x + y f_y = n f."],
    remember: "The degree n is the power of t."
  },
  "Deductions from Euler's theorem": {
    simple: "Differentiating Euler's equation gives a relation involving second-order partial derivatives.",
    steps: ["Start with x f_x + y f_y = n f.", "Differentiate with respect to x and y.", "Collect terms involving f_xx, f_xy and f_yy.", "Use the second-order result."],
    remember: "The second-order identity contains x², 2xy and y²."
  },
  "Maxima and minima of two variables": {
    simple: "A maximum or minimum occurs at a stationary point where both first partial derivatives are zero.",
    steps: ["Solve f_x = 0 and f_y = 0.", "Find the stationary point.", "Calculate r = f_xx, s = f_xy and t = f_yy.", "Use rt − s² to classify the point."],
    remember: "rt − s² > 0 with r > 0 gives a minimum; with r < 0 gives a maximum."
  },
  "Successive differentiation": {
    simple: "Successive differentiation means finding the first, second, third and higher derivatives.",
    steps: ["Differentiate once for f′.", "Differentiate again for f″.", "Continue in the same way.", "Use the pattern to find the nth derivative."],
    remember: "Each derivative is found by differentiating the previous derivative."
  },
  "Derivatives of standard functions": {
    simple: "Use standard derivative rules and the product or chain rule when functions are combined.",
    steps: ["Identify the basic functions.", "Apply the standard derivative formula.", "Use the product rule for u·v.", "Use the chain rule for a function inside another function."],
    remember: "D(e^x) = e^x, D(sin x) = cos x and D(cos x) = −sin x."
  },
  "Leibnitz's theorem": {
    simple: "Leibnitz's theorem gives the nth derivative of a product without differentiating repeatedly.",
    steps: ["Write the product as uv.", "Find derivatives of u and v.", "Use binomial coefficients C(n,r).", "Add all terms C(n,r)u^(n−r)v^(r)." ],
    remember: "The derivative orders of u and v add to n."
  },
  "Inverse of a matrix": {
    simple: "The inverse undoes a matrix multiplication. It exists only when the determinant is non-zero.",
    steps: ["Find det(A).", "Check det(A) ≠ 0.", "Find the adjoint matrix.", "Use A⁻¹ = adj(A)/det(A).", "Check AA⁻¹ = I."],
    remember: "A zero determinant means no inverse."
  },
  "Addition, multiplication and transpose": {
    simple: "Addition is element-by-element; multiplication uses rows by columns; transpose swaps rows and columns.",
    steps: ["For addition, match corresponding positions.", "For multiplication, multiply each row by each column.", "Add the products in each row-column pair.", "For transpose, interchange rows and columns."],
    remember: "Matrix multiplication is not generally commutative."
  },
  "Symmetric and skew-symmetric matrices": {
    simple: "A symmetric matrix is unchanged by transpose; a skew-symmetric matrix changes sign.",
    steps: ["Find Aᵀ.", "Compare Aᵀ with A.", "If equal, the matrix is symmetric.", "If Aᵀ = −A, it is skew-symmetric."],
    remember: "A skew-symmetric matrix has zeros on its main diagonal."
  },
  "Hermitian, skew-Hermitian, unitary and orthogonal matrices": {
    simple: "These matrix types use the conjugate transpose or a product with the identity.",
    steps: ["Find the conjugate transpose A*.", "Check A* = A for Hermitian.", "Check A* = −A for skew-Hermitian.", "Check A*A = I for unitary.", "For real matrices, check AᵀA = I for orthogonal."],
    remember: "Hermitian and unitary properties use the conjugate transpose."
  },
  "Properties of matrices": {
    simple: "Matrix properties tell you which algebra rules remain valid and which do not.",
    steps: ["Check associativity for three matrices.", "Use distributivity for A(B+C).", "Use transpose rules carefully.", "Remember that AB need not equal BA."],
    remember: "The order of matrices in a product cannot generally be changed."
  },
  "Rank, echelon form and normal form": {
    simple: "Rank is the number of independent rows or columns.",
    steps: ["Use row operations to create zeros below pivots.", "Reduce the matrix to echelon form.", "Count non-zero rows.", "For normal form, continue to an identity block of that size."],
    remember: "Rank is unchanged by elementary row operations."
  },
  "PAQ form for 3 × 3 matrices": {
    simple: "PAQ form uses row and column operations to reduce a matrix to normal form.",
    steps: ["Use row operations for P.", "Use column operations for Q.", "Create a leading 1.", "Make the other entries in its row and column zero.", "Continue until the form is [I_r 0; 0 0]."],
    remember: "P acts on rows; Q acts on columns."
  },
  "Systems of linear equations": {
    simple: "A system is consistent if at least one solution exists.",
    steps: ["Write the system as AX = B.", "Form the augmented matrix [A|B].", "Find rank(A) and rank([A|B]).", "Compare the ranks with the number of unknowns."],
    remember: "Equal ranks give consistency; different ranks give no solution."
  },
  "Newton–Raphson method": {
    simple: "Newton–Raphson uses a tangent line to move from an estimate toward a root.",
    steps: ["Choose a suitable starting value x₀.", "Calculate f(x_n).", "Calculate f′(x_n).", "Use x_(n+1) = x_n − f(x_n)/f′(x_n).", "Repeat until the values stop changing."],
    remember: "A good initial value is important."
  },
  "Regula–Falsi method": {
    simple: "Regula–Falsi uses a chord joining two bracket endpoints to estimate the root.",
    steps: ["Choose a and b with opposite function signs.", "Calculate f(a) and f(b).", "Use the chord formula for x.", "Check the sign at x.", "Replace the endpoint with the same sign and repeat."],
    remember: "The root must remain inside the bracket."
  },
  "Gauss–Jacobi iteration": {
    simple: "Jacobi calculates every new unknown from the previous iteration.",
    steps: ["Rearrange each equation for one unknown.", "Choose initial values.", "Calculate all new values from the old values.", "Use the complete new set in the next iteration.", "Repeat until convergence."],
    remember: "No new value is used in the same iteration."
  },
  "Gauss–Seidel iteration": {
    simple: "Gauss–Seidel improves Jacobi by using each newly calculated value immediately.",
    steps: ["Rearrange each equation for one unknown.", "Choose initial values.", "Calculate x₁ and use it immediately for x₂.", "Continue in order through all unknowns.", "Repeat until convergence."],
    remember: "New values are used in the same iteration."
  },
  "Basic concepts of complex numbers": {
    simple: "Start by recognising the real part, imaginary part, conjugate and modulus.",
    steps: ["Write z = a + bi.", "Identify a and b.", "Use i² = −1.", "Find z̄ by changing the sign of bi.", "Find |z| using √(a² + b²)."],
    remember: "The imaginary part is b, not bi."
  },
  "Complex numbers in electrical circuits": {
    simple: "Electrical impedance is written as R + jX, where j means the imaginary unit.",
    steps: ["Identify resistance R.", "Identify reactance X.", "Write Z = R + jX.", "Find |Z| = √(R² + X²).", "Use the argument for phase."],
    remember: "In circuits, j is used instead of i to avoid confusion with current."
  },
  "Applications in electrical circuits": {
    simple: "Complex numbers keep magnitude and phase together in one representation.",
    steps: ["Write impedance as R + jX.", "Find the magnitude.", "Find the phase angle.", "Use 1/Z for admittance when needed."],
    remember: "Magnitude gives opposition; argument gives phase."
  },
  "Total differentials and implicit functions": {
    simple: "A total differential gives the small change in a function when every variable changes.",
    steps: ["Find partial derivatives.", "Multiply each by its variable change.", "Add the terms.", "For F(x,y)=0, use dy/dx = −F_x/F_y."],
    remember: "A total differential includes every independent-variable change."
  },
  "Euler's theorem with three variables": {
    simple: "The three-variable form adds the z contribution to Euler's theorem.",
    steps: ["Check homogeneity of degree n.", "Find f_x, f_y and f_z.", "Multiply each derivative by its variable.", "Verify x f_x + y f_y + z f_z = n f."],
    remember: "Every independent variable contributes one term."
  },
  "Jacobian of two and three variables": {
    simple: "A Jacobian is a determinant made from first partial derivatives.",
    steps: ["Identify the old and new variables.", "Write the partial derivatives.", "Arrange them in a determinant.", "Evaluate the determinant."],
    remember: "The Jacobian is a determinant, not a matrix."
  },
  "Lagrange's multiplier method": {
    simple: "Use Lagrange multipliers to find an extremum while satisfying a constraint.",
    steps: ["Write the objective function f.", "Write the constraint g = 0.", "Set ∇f = λ∇g.", "Solve the equations together.", "Check the constraint."],
    remember: "The multiplier λ is an unknown to be found."
  },
  "Inverse matrices in coding theory": {
    simple: "A matrix can encode a message and its inverse can decode it.",
    steps: ["Represent the message as a matrix.", "Multiply by the encoding matrix.", "Find the inverse matrix.", "Multiply the coded message by the inverse."],
    remember: "The encoding matrix must be invertible."
  },
  "Normal form and PAQ form for m × n matrices": {
    simple: "Rectangular matrices can be reduced to a normal form with an identity block.",
    steps: ["Find the rank.", "Use row operations.", "Use column operations.", "Create an identity block of size rank.", "Place remaining entries as zeros."],
    remember: "The identity block size equals the rank."
  },
  "Indeterminate forms and L'Hospital's rule": {
    simple: "L'Hospital's rule helps evaluate 0/0 or ∞/∞ limits.",
    steps: ["Substitute the limit value.", "Check for 0/0 or ∞/∞.", "Differentiate numerator and denominator separately.", "Re-evaluate the limit.", "Repeat only if the form still qualifies."],
    remember: "Do not use the quotient rule for the numerator and denominator."
  },
  "Gauss elimination and Gauss–Jordan methods": {
    simple: "Both methods use row operations; Gauss–Jordan continues until the coefficient matrix becomes an identity.",
    steps: ["Write the augmented matrix.", "Create zeros below the pivots.", "Use back substitution for Gauss elimination.", "For Gauss–Jordan, create zeros above and below pivots.", "Read the solution from the reduced matrix."],
    remember: "Gauss elimination gives triangular form; Gauss–Jordan gives reduced form."
  }
};

function formatFormula(formula) {
  return formula.split(" · ").map((line) => `<span>${formatFormulaNotation(line)}</span>`).join("");
}

function formatFormulaGuide(guide) {
  if (!guide) return "";
  return `<div class="formula-guide"><b>Read it step by step</b><ul>${guide.map((item) => `<li>${formatFormulaNotation(item)}</li>`).join("")}</ul></div>`;
}

function formatLearningGuide(title, topicGuide) {
  const guide = topicGuide || learningGuides[title];
  if (!guide) return "";
  return `<div class="learning-guide">
    <div class="simple-explanation"><b>In simple words</b><p>${guide.simple}</p></div>
    <div class="learning-steps"><b>How to learn and solve it</b><ol>${guide.steps.map((step) => `<li>${step}</li>`).join("")}</ol></div>
    <div class="key-reminder"><b>Key reminder</b><p>${guide.remember}</p></div>
  </div>`;
}

function renderModules(semester, selected = 0) {
  const data = syllabus[semester];
  $("#moduleHeading").innerHTML = `${data.title} <span>modules</span>`;
  $("#moduleIntro").textContent = data.intro;
  $("#moduleList").innerHTML = "";
  data.modules.forEach((module, index) => {
    const button = document.createElement("button");
    button.className = `module-button${index === selected ? " active" : ""}`;
    button.innerHTML = `<span>0${index + 1}</span><b>${module.name}</b><i>↗</i>`;
    button.addEventListener("click", () => renderModules(semester, index));
    $("#moduleList").appendChild(button);
  });

  const module = data.modules[selected];
  const detail = $("#moduleDetail");

  const topicMarkup = module.topics.map((topic) => `
    <section class="topic-card">
      <button class="topic-toggle" type="button" aria-expanded="false">
        <span>${topic.title}</span><i>+</i>
      </button>
      <div class="topic-content" hidden>
        <p>${topic.explanation}</p>
        ${formatLearningGuide(topic.title, topic.guide)}
        <div class="formula">
          <b>Formula — read it step by step</b>
          <div class="formula-lines">${formatFormula(topic.formula)}</div>
          <p class="formula-reading"><b>How to read it:</b> The left side is the value you want to find. The right side tells you how to calculate it.</p>
          ${formatFormulaGuide(topic.formulaGuide)}
        </div>
        <div class="worked-example"><b>Worked examples</b>${topic.examples.map((example, index) => `<p><span>${index + 1}</span><span class="example-text">${formatWorkedExample(example)}</span></p>`).join("")}</div>
      </div>
    </section>`).join("");
  const selfMarkup = module.selfLearning.map((item) => `
    <section class="self-learning-card">
      <button class="topic-toggle self-toggle" type="button" aria-expanded="false">
        <span><small>SELF-LEARNING</small>${item.title}</span><i>+</i>
      </button>
      <div class="topic-content" hidden>
        <p>${item.explanation}</p>
        ${formatLearningGuide(item.title, item.guide)}
        <p class="self-practice"><b>Try this:</b> ${item.practice}</p>
      </div>
    </section>`).join("");
  detail.innerHTML = `<span class="detail-tag">${data.code} · MODULE ${String(selected + 1).padStart(2, "0")}</span>
    <h3>${module.name}</h3><p>${module.focus}</p><h4 class="learning-heading">Learning content</h4>${topicMarkup}
    <h4 class="learning-heading">Self-learning topics</h4>${selfMarkup}`;

  $$("#moduleDetail .topic-toggle").forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const wasOpen = toggle.getAttribute("aria-expanded") === "true";
      $$("#moduleDetail .topic-toggle").forEach((item) => {
        item.setAttribute("aria-expanded", "false");
        item.querySelector("i").textContent = "+";
        item.nextElementSibling.hidden = true;
      });
      if (!wasOpen) {
        toggle.setAttribute("aria-expanded", "true");
        toggle.querySelector("i").textContent = "−";
        toggle.nextElementSibling.hidden = false;
      }
    });
  });
}

let activeSemester = 1;
$$(".subject-card").forEach((card) => card.addEventListener("click", () => {
  activeSemester = Number(card.dataset.semester);
  $$(".subject-card").forEach((item) => item.classList.toggle("active", item === card));
  renderModules(activeSemester);
  navigateTo("modules");
}));
renderModules(1);

const quizQuestions = [
  { module: "Complex Numbers", q: "What is the modulus of 3 + 4i?", options: ["5", "7", "12", "1"], answer: "5", explain: "|3 + 4i| = √(3² + 4²) = 5." },
  { module: "Complex Numbers", q: "Which formula is De Moivre's theorem?", options: ["(cos θ + i sin θ)^n = cos nθ + i sin nθ", "e^x = 1 + x", "x² + y² = r²", "z = a + b"], answer: "(cos θ + i sin θ)^n = cos nθ + i sin nθ", explain: "De Moivre's theorem raises a polar complex number to integer power n." },
  { module: "Hyperbolic Functions", q: "What is cosh 0?", options: ["0", "1", "−1", "e"], answer: "1", explain: "cosh 0 = (e⁰ + e⁻⁰)/2 = 1." },
  { module: "Hyperbolic Functions", q: "What is Log z in polar form?", options: ["ln r + i(θ + 2πk)", "r + iθ", "ln θ", "e^(iθ)"], answer: "ln r + i(θ + 2πk)", explain: "A complex logarithm contains ln r and the multivalued argument." },
  { module: "Partial Differentiation", q: "For f = x²y, what is ∂f/∂x?", options: ["2xy", "x²", "2x", "y²"], answer: "2xy", explain: "Treat y as constant; differentiate x² to get 2x, then multiply by y." },
  { module: "Partial Differentiation", q: "Euler's theorem for homogeneous degree n is:", options: ["x f_x + y f_y = n f", "f_x + f_y = 0", "x f_x − y f_y = f", "f_xy = f_yx"], answer: "x f_x + y f_y = n f", explain: "Euler's theorem relates the partial derivatives to the degree n." },
  { module: "Applications", q: "At a stationary point, f_x and f_y are:", options: ["Both zero", "Both positive", "One zero", "Undefined"], answer: "Both zero", explain: "A stationary point satisfies f_x = 0 and f_y = 0." },
  { module: "Applications", q: "Leibnitz's theorem gives the nth derivative of:", options: ["A product", "A quotient", "A matrix", "A limit"], answer: "A product", explain: "Leibnitz's theorem expands the nth derivative of uv." },
  { module: "Matrices", q: "A matrix is invertible if:", options: ["det(A) ≠ 0", "det(A) = 0", "A is rectangular", "A has a zero row"], answer: "det(A) ≠ 0", explain: "A square matrix has an inverse only when its determinant is non-zero." },
  { module: "Matrices", q: "If rank(A) = rank([A|B]) < n, the system has:", options: ["Infinitely many solutions", "A unique solution", "No solution", "No rank"], answer: "Infinitely many solutions", explain: "Equal ranks below the number of unknowns indicate dependent equations." },
  { module: "Numerical Methods", q: "Newton–Raphson uses:", options: ["f(x) and f′(x)", "Only f′′(x)", "A matrix determinant", "A logarithm"], answer: "f(x) and f′(x)", explain: "The iteration is x_(n+1) = x_n − f(x_n)/f′(x_n)." },
  { module: "Numerical Methods", q: "Gauss–Seidel differs from Jacobi because:", options: ["It uses newly computed values immediately", "It uses only determinants", "It never iterates", "It uses a derivative"], answer: "It uses newly computed values immediately", explain: "Gauss–Seidel updates values in sequence and uses them within the same iteration." },
  { module: "Complex Numbers", q: "What is the conjugate of 4 − 7i?", options: ["4 + 7i", "−4 + 7i", "4 − 7i", "−4 − 7i"], answer: "4 + 7i", explain: "Change the sign of the imaginary part." },
  { module: "Complex Numbers", q: "What is i²?", options: ["−1", "1", "i", "0"], answer: "−1", explain: "By definition, i² = −1." },
  { module: "Complex Numbers", q: "In z = 6 + 2i, what is the imaginary part?", options: ["2", "6", "2i", "8"], answer: "2", explain: "The imaginary part is the coefficient of i, which is 2." },
  { module: "Complex Numbers", q: "Which is the polar form of a complex number?", options: ["r(cos θ + i sin θ)", "a + bi", "e^x", "x² + y²"], answer: "r(cos θ + i sin θ)", explain: "Polar form uses modulus r and argument θ." },
  { module: "Complex Numbers", q: "For z = 1 + i, what is r?", options: ["√2", "2", "1", "0"], answer: "√2", explain: "r = √(1² + 1²) = √2." },
  { module: "Complex Numbers", q: "The square roots of i are separated by:", options: ["π", "π/2", "2π", "π/4"], answer: "π", explain: "Two square roots differ by 2π/2 = π." },
  { module: "Hyperbolic Functions", q: "Which expression defines sinh x?", options: ["(e^x − e^(−x))/2", "(e^x + e^(−x))/2", "e^x − 1", "sin x"], answer: "(e^x − e^(−x))/2", explain: "The defining expression for sinh x is (e^x − e^(−x))/2." },
  { module: "Hyperbolic Functions", q: "What is sinh 0?", options: ["0", "1", "−1", "e"], answer: "0", explain: "sinh 0 = (e⁰ − e⁻⁰)/2 = 0." },
  { module: "Hyperbolic Functions", q: "Which identity is correct?", options: ["cosh²x − sinh²x = 1", "cosh²x + sinh²x = 0", "sinh²x − cosh²x = 1", "cosh x = sinh x"], answer: "cosh²x − sinh²x = 1", explain: "This is the fundamental hyperbolic identity." },
  { module: "Hyperbolic Functions", q: "The real part of e^(x+iy) is:", options: ["e^x cos y", "e^x sin y", "e^y cos x", "x + y"], answer: "e^x cos y", explain: "e^(x+iy) = e^x(cos y + i sin y)." },
  { module: "Hyperbolic Functions", q: "Which function gives the inverse hyperbolic sine?", options: ["ln(x + √(x² + 1))", "sin⁻¹x", "e^x", "cosh x"], answer: "ln(x + √(x² + 1))", explain: "This logarithmic expression is sinh⁻¹x." },
  { module: "Hyperbolic Functions", q: "For z = −1, Log z has argument:", options: ["π + 2πk", "0 + 2πk", "π/2 + 2πk", "−π/2 + 2πk"], answer: "π + 2πk", explain: "The point −1 lies on the negative real axis, with argument π + 2πk." },
  { module: "Partial Differentiation", q: "For f = x³y, what is f_x?", options: ["3x²y", "x³", "3x²", "y³"], answer: "3x²y", explain: "Treat y as constant and differentiate x³." },
  { module: "Partial Differentiation", q: "For f = x² + y², what is f_y?", options: ["2y", "2x", "x²", "2xy"], answer: "2y", explain: "Treat x as constant and differentiate y²." },
  { module: "Partial Differentiation", q: "For f = x²y, what is f_xy?", options: ["2x", "2y", "x²", "2xy"], answer: "2x", explain: "First f_x = 2xy, then differentiate with respect to y." },
  { module: "Partial Differentiation", q: "For f = x² + 3y, what is f_xx?", options: ["2", "3", "2x", "0"], answer: "2", explain: "f_x = 2x, so f_xx = 2." },
  { module: "Partial Differentiation", q: "Euler's theorem applies to:", options: ["Homogeneous functions", "Any polynomial", "Only linear functions", "Only matrices"], answer: "Homogeneous functions", explain: "Euler's theorem is specifically for homogeneous functions." },
  { module: "Partial Differentiation", q: "In the chain rule, dz/dt includes:", options: ["All variables depending on t", "Only x", "Only y", "Only constants"], answer: "All variables depending on t", explain: "Each variable path contributes its partial derivative times its rate of change." },
  { module: "Applications", q: "The first step in finding maxima is:", options: ["Solve f_x = 0 and f_y = 0", "Find the determinant", "Use the chain rule", "Find rank"], answer: "Solve f_x = 0 and f_y = 0", explain: "Stationary points satisfy both first partial derivatives equal to zero." },
  { module: "Applications", q: "If rt − s² < 0, the stationary point is:", options: ["A saddle point", "A minimum", "A maximum", "Undefined"], answer: "A saddle point", explain: "A negative discriminant indicates a saddle point." },
  { module: "Applications", q: "For y = x⁴, what is y″?", options: ["12x²", "4x³", "24x", "x⁴"], answer: "12x²", explain: "y′ = 4x³ and y″ = 12x²." },
  { module: "Applications", q: "D(sin x) equals:", options: ["cos x", "−sin x", "−cos x", "tan x"], answer: "cos x", explain: "The derivative of sin x is cos x." },
  { module: "Applications", q: "D(e^x) equals:", options: ["e^x", "xe^(x−1)", "1", "ln x"], answer: "e^x", explain: "The exponential function e^x is its own derivative." },
  { module: "Applications", q: "Leibnitz's theorem uses:", options: ["Binomial coefficients", "Matrix ranks", "Logarithms only", "Limits only"], answer: "Binomial coefficients", explain: "The nth derivative of a product uses binomial coefficients." },
  { module: "Matrices", q: "What is the transpose of [[1,2],[3,4]]?", options: ["[[1,3],[2,4]]", "[[1,2],[3,4]]", "[[4,3],[2,1]]", "[[2,1],[4,3]]"], answer: "[[1,3],[2,4]]", explain: "Rows become columns." },
  { module: "Matrices", q: "A symmetric matrix satisfies:", options: ["Aᵀ = A", "Aᵀ = −A", "A² = 0", "det(A) = 0"], answer: "Aᵀ = A", explain: "A symmetric matrix is unchanged by transpose." },
  { module: "Matrices", q: "A skew-symmetric matrix has diagonal entries:", options: ["Zero", "One", "Any value", "Negative one"], answer: "Zero", explain: "Aᵀ = −A forces each diagonal entry to be zero." },
  { module: "Matrices", q: "The rank of a matrix is:", options: ["Number of independent rows", "Number of columns", "Determinant", "Trace"], answer: "Number of independent rows", explain: "Rank counts independent rows or columns." },
  { module: "Matrices", q: "Which matrix satisfies AᵀA = I?", options: ["Orthogonal", "Symmetric", "Skew-symmetric", "Singular"], answer: "Orthogonal", explain: "An orthogonal matrix satisfies AᵀA = I." },
  { module: "Matrices", q: "For AX = B, a unique solution requires:", options: ["rank(A)=rank([A|B])=n", "rank(A)=0", "rank(A)≠rank([A|B])", "det(A)=0"], answer: "rank(A)=rank([A|B])=n", explain: "The common rank must equal the number of unknowns." },
  { module: "Numerical Methods", q: "Newton–Raphson formula is:", options: ["x_(n+1)=x_n−f(x_n)/f′(x_n)", "x_(n+1)=x_n+f(x_n)", "x_(n+1)=f′(x_n)", "x_(n+1)=x_n²"], answer: "x_(n+1)=x_n−f(x_n)/f′(x_n)", explain: "This is the standard Newton–Raphson iteration." },
  { module: "Numerical Methods", q: "Regula–Falsi requires:", options: ["A bracket with opposite signs", "A derivative", "A matrix", "An identity"], answer: "A bracket with opposite signs", explain: "The bracket must contain a root, so f(a) and f(b) have opposite signs." },
  { module: "Numerical Methods", q: "In Jacobi iteration, new values are calculated from:", options: ["The previous iteration", "Only the current x", "A determinant", "The inverse matrix"], answer: "The previous iteration", explain: "Jacobi does not use newly calculated values in the same iteration." },
  { module: "Numerical Methods", q: "Gauss–Seidel uses:", options: ["New values immediately", "Only previous values", "No iteration", "Only derivatives"], answer: "New values immediately", explain: "Gauss–Seidel updates values in sequence." },
  { module: "Numerical Methods", q: "A stopping condition is usually based on:", options: ["Small change between iterations", "A zero determinant", "A matrix transpose", "A trigonometric value"], answer: "Small change between iterations", explain: "Iteration stops when successive values differ by less than the required tolerance." },
  { module: "Numerical Methods", q: "Gauss–Jacobi and Gauss–Seidel solve:", options: ["Systems of linear equations", "Only transcendental equations", "Only matrices of rank 1", "Only differential equations"], answer: "Systems of linear equations", explain: "Both methods are iterative methods for linear systems." }
];

quizQuestions.forEach((question) => {
  question.semester = 1;
});

const semester2QuizQuestions = [
  { module: "Differential Equations of First Order and First Degree", q: "A differential equation is exact when:", options: ["∂M/∂y = ∂N/∂x", "M=N", "∂M/∂x=∂N/∂y", "M+N=0"], answer: "∂M/∂y = ∂N/∂x", explain: "Exactness requires the partial derivatives to be equal." },
  { module: "Differential Equations of First Order and First Degree", q: "The integrating factor of dy/dx+P(x)y=Q(x) is:", options: ["e^(∫P dx)", "e^(∫Q dx)", "P(x)", "Q(x)"], answer: "e^(∫P dx)", explain: "The standard linear equation uses IF=e^(∫P dx)." },
  { module: "Differential Equations of First Order and First Degree", q: "Bernoulli's equation becomes linear with:", options: ["v=y^(1−n)", "v=y^n", "v=1/y", "v=x+y"], answer: "v=y^(1−n)", explain: "The substitution v=y^(1−n) converts Bernoulli's equation to linear form." },
  { module: "Differential Equations of First Order and First Degree", q: "For (2x+y)dx+(x+2y)dy=0, ∂M/∂y is:", options: ["1", "2", "x", "y"], answer: "1", explain: "M=2x+y, so differentiating with respect to y gives 1." },
  { module: "Differential Equations of First Order and First Degree", q: "The general solution of an exact equation contains:", options: ["One constant C", "Two constants", "No constant", "A matrix"], answer: "One constant C", explain: "A first-order equation has one arbitrary constant." },
  { module: "Differential Equations of First Order and First Degree", q: "An integrating factor makes an equation:", options: ["Exact", "Homogeneous", "Singular", "Nonlinear"], answer: "Exact", explain: "Multiplication by an integrating factor makes the equation exact." },
  { module: "Linear Differential Equations with Constant Coefficients of Higher Order", q: "The auxiliary equation is formed by replacing D with:", options: ["m", "x", "y", "C"], answer: "m", explain: "The operator D is replaced by m to form the auxiliary equation." },
  { module: "Linear Differential Equations with Constant Coefficients of Higher Order", q: "The complementary function solves:", options: ["The homogeneous equation", "The nonhomogeneous equation only", "A matrix equation", "An integral"], answer: "The homogeneous equation", explain: "The C.F. solves f(D)y=0." },
  { module: "Linear Differential Equations with Constant Coefficients of Higher Order", q: "For (D²−3D+2)y=0, the roots are:", options: ["1 and 2", "−1 and −2", "0 and 3", "2 and 3"], answer: "1 and 2", explain: "m²−3m+2=(m−1)(m−2)." },
  { module: "Linear Differential Equations with Constant Coefficients of Higher Order", q: "The particular integral is written as:", options: ["X/f(D)", "f(D)/X", "X·f(D)", "D/X"], answer: "X/f(D)", explain: "The operator inverse gives P.I.=X/f(D)." },
  { module: "Linear Differential Equations with Constant Coefficients of Higher Order", q: "Variation of parameters uses:", options: ["The Wronskian", "A determinant of constants", "The Gamma function", "The trapezoidal rule"], answer: "The Wronskian", explain: "The Wronskian is used in the variation-of-parameters formula." },
  { module: "Linear Differential Equations with Constant Coefficients of Higher Order", q: "For distinct roots m₁ and m₂, C.F. contains:", options: ["C₁e^(m₁x)+C₂e^(m₂x)", "C₁x+C₂", "C₁sin x+C₂cos x", "C₁e^x"], answer: "C₁e^(m₁x)+C₂e^(m₂x)", explain: "Distinct real roots give two exponential terms." },
  { module: "Beta and Gamma Functions, Differentiation under Integral Sign", q: "Γ(n+1) equals:", options: ["nΓ(n)", "Γ(n)+1", "n!", "Γ(n)/n"], answer: "nΓ(n)", explain: "The Gamma recurrence relation is Γ(n+1)=nΓ(n)." },
  { module: "Beta and Gamma Functions, Differentiation under Integral Sign", q: "Γ(5) equals:", options: ["24", "120", "5", "4"], answer: "24", explain: "Γ(5)=4!=24." },
  { module: "Beta and Gamma Functions, Differentiation under Integral Sign", q: "B(m,n) is related to Gamma by:", options: ["Γ(m)Γ(n)/Γ(m+n)", "Γ(m+n)/Γ(m)Γ(n)", "Γ(m)+Γ(n)", "Γ(mn)"], answer: "Γ(m)Γ(n)/Γ(m+n)", explain: "This is the standard Beta-Gamma relation." },
  { module: "Beta and Gamma Functions, Differentiation under Integral Sign", q: "The Gamma integral has lower limit:", options: ["0", "1", "−∞", "π"], answer: "0", explain: "Γ(n)=∫₀^∞ e^(−x)x^(n−1)dx." },
  { module: "Beta and Gamma Functions, Differentiation under Integral Sign", q: "Differentiation under the integral sign requires:", options: ["Constant limits", "Variable limits only", "A matrix", "An exact equation"], answer: "Constant limits", explain: "The simple formula applies when the limits are constant." },
  { module: "Beta and Gamma Functions, Differentiation under Integral Sign", q: "B(2,3) equals:", options: ["1/12", "1/6", "1/24", "2"], answer: "1/12", explain: "B(2,3)=1!·2!/4!=2/24=1/12." },
  { module: "Multiple Integration-I", q: "In polar coordinates, dA equals:", options: ["r dr dθ", "dr dθ", "r² dr dθ", "dx dy"], answer: "r dr dθ", explain: "The polar area element includes the Jacobian r." },
  { module: "Multiple Integration-I", q: "The Cartesian relation x=r cos θ gives:", options: ["x=r cos θ", "x=r sin θ", "x=r²", "x=θ"], answer: "x=r cos θ", explain: "This is the standard Cartesian-to-polar relation." },
  { module: "Multiple Integration-I", q: "Changing order requires:", options: ["Redrawing the region", "Changing f only", "Removing limits", "Using a matrix"], answer: "Redrawing the region", explain: "The region must be redrawn to obtain correct new limits." },
  { module: "Multiple Integration-I", q: "A double integral adds values over:", options: ["A two-dimensional region", "A line", "A point", "A three-dimensional solid"], answer: "A two-dimensional region", explain: "A double integral integrates over a planar region." },
  { module: "Multiple Integration-I", q: "The inner integral is evaluated:", options: ["First", "Last", "Never", "After changing variables twice"], answer: "First", explain: "Repeated integrals are evaluated from the innermost outward." },
  { module: "Multiple Integration-I", q: "Polar coordinates are useful for:", options: ["Circular regions", "Only rectangular regions", "Only lines", "Only matrices"], answer: "Circular regions", explain: "Circular and radial regions have simpler polar limits." },
  { module: "Multiple Integration-II", q: "The volume element in cylindrical coordinates is:", options: ["r dr dθ dz", "dr dθ dz", "r² dr dθ dz", "dx dy dz"], answer: "r dr dθ dz", explain: "Cylindrical volume element includes the factor r." },
  { module: "Multiple Integration-II", q: "The spherical volume element is:", options: ["ρ² sin φ dρ dφ dθ", "ρ dr dθ", "sin φ dρ dφ", "dx dy dz"], answer: "ρ² sin φ dρ dφ dθ", explain: "The spherical Jacobian is ρ² sin φ." },
  { module: "Multiple Integration-II", q: "Area by double integration uses:", options: ["∫∫1 dA", "∫∫ρ dA", "∫1 dx", "∫∫∫dV"], answer: "∫∫1 dA", explain: "Integrating 1 over a region gives area." },
  { module: "Multiple Integration-II", q: "Mass over a region uses:", options: ["∫∫ρ(x,y)dA", "∫∫1 dA", "∫ρ dx", "∫∫∫1 dV"], answer: "∫∫ρ(x,y)dA", explain: "Surface density is integrated over the area." },
  { module: "Multiple Integration-II", q: "A triple integral integrates over:", options: ["A solid", "A curve", "A plane region", "A point"], answer: "A solid", explain: "Triple integrals add values over a three-dimensional region." },
  { module: "Multiple Integration-II", q: "For a cylinder, cylindrical coordinates usually simplify:", options: ["The radius and angle limits", "The Gamma function", "The auxiliary equation", "The matrix rank"], answer: "The radius and angle limits", explain: "Cylindrical coordinates naturally describe circular cross-sections." },
  { module: "Numerical Solution of Ordinary Differential Equations and Numerical Integration", q: "Euler's formula is:", options: ["y_(n+1)=y_n+h f(x_n,y_n)", "y_(n+1)=y_n+h²", "y_(n+1)=f′(x_n)", "y_(n+1)=x_n+y_n"], answer: "y_(n+1)=y_n+h f(x_n,y_n)", explain: "Euler advances by one tangent slope." },
  { module: "Numerical Solution of Ordinary Differential Equations and Numerical Integration", q: "RK4 uses how many slopes?", options: ["4", "2", "3", "1"], answer: "4", explain: "Runge–Kutta fourth order uses k₁, k₂, k₃ and k₄." },
  { module: "Numerical Solution of Ordinary Differential Equations and Numerical Integration", q: "Modified Euler improves:", options: ["Euler's estimate", "The Gamma function", "Matrix rank", "The Wronskian"], answer: "Euler's estimate", explain: "Modified Euler averages slopes to improve the Euler estimate." },
  { module: "Numerical Solution of Ordinary Differential Equations and Numerical Integration", q: "Trapezoidal rule uses:", options: ["Straight-line sections", "Parabolic sections", "Cubic sections", "Tangent circles"], answer: "Straight-line sections", explain: "The trapezoidal rule joins consecutive points with straight lines." },
  { module: "Numerical Solution of Ordinary Differential Equations and Numerical Integration", q: "Simpson's 1/3 rule needs:", options: ["An even number of subintervals", "A zero step size", "A matrix", "A derivative"], answer: "An even number of subintervals", explain: "The 1/3 rule uses pairs of subintervals." },
  { module: "Numerical Solution of Ordinary Differential Equations and Numerical Integration", q: "The step size is:", options: ["h=(b−a)/n", "h=a+b", "h=n/a", "h=ab"], answer: "h=(b−a)/n", explain: "The interval length is divided by the number of subintervals." }
];

semester2QuizQuestions.forEach((question) => {
  question.semester = 2;
});
quizQuestions.push(...semester2QuizQuestions);

let activeQuizQuestions = [];
const quizSeenByKey = {};
let quizIndex = 0;
let quizScore = 0;
let quizAnswered = false;
let quizFinished = false;
const quizAnswers = [];

function renderQuiz() {
  quizAnswered = false;
  const question = activeQuizQuestions[quizIndex];
  $("#quizCounter").textContent = `Question ${quizIndex + 1} of ${activeQuizQuestions.length}`;
  $("#quizProgress").style.width = `${(quizIndex / activeQuizQuestions.length) * 100}%`;
  $("#quizQuestion").textContent = question.q;
  $("#quizFeedback").textContent = "Choose the correct answer.";
  $("#quizScore").textContent = `Score: ${quizScore}`;
  $("#nextQuestion").disabled = true;
  $("#nextQuestion").textContent = "Next question →";
  $("#answerGrid").innerHTML = "";
  question.options.forEach((value) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = value;
    button.addEventListener("click", () => {
      if (quizAnswered) return;
      quizAnswered = true;
      const correct = value === question.answer;
      if (correct) quizScore++;
      quizAnswers.push({ question: question.q, selected: value, answer: question.answer, explain: question.explain, correct });
      $$(".answer-option").forEach((option) => {
        option.disabled = true;
        if (option.textContent === question.answer) option.classList.add("correct");
      });
      if (!correct) button.classList.add("incorrect");
      $("#quizFeedback").textContent = `${correct ? "Correct!" : `Not quite. Correct answer: ${question.answer}.`} ${question.explain}`;
      $("#quizScore").textContent = `Score: ${quizScore}`;
      $("#nextQuestion").disabled = false;
    });
    $("#answerGrid").appendChild(button);
  });
}

function showQuizResult() {
  quizFinished = true;
  $("#quizProgress").style.width = "100%";
  $("#quizQuestion").textContent = `You scored ${quizScore} out of ${activeQuizQuestions.length}`;
  $("#answerGrid").innerHTML = `<div class="quiz-review">${quizAnswers.map((item, index) => `
    <div class="${item.correct ? "review-correct" : "review-wrong"}">
      <b>${index + 1}. ${item.question}</b>
      <p>${item.correct ? "Your answer is correct." : `Your answer: ${item.selected}. Correct answer: ${item.answer}.`} ${item.explain}</p>
    </div>`).join("")}</div>`;
  $("#quizFeedback").textContent = quizScore >= Math.ceil(activeQuizQuestions.length * 0.75) ? "Excellent work!" : "Review the answer explanations and retry.";
  $("#nextQuestion").textContent = "Retry quiz ↻";
  $("#nextQuestion").disabled = false;
}

$("#nextQuestion").addEventListener("click", () => {
  if (quizFinished) {
    startQuiz(); return;
  }
  if (!quizAnswered) return;
  if (quizIndex < activeQuizQuestions.length - 1) {
    quizIndex++; renderQuiz();
  } else {
    showQuizResult();
  }
});

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function startQuiz() {
  const moduleMode = $("#quizMode").value === "module";
  const selectedSemester = Number($("#quizSemester").value);
  const selectedModule = $("#quizModule").value;
  const requestedCount = Number($("#quizCount").value);
  let bank = quizQuestions.filter((question) => question.semester === selectedSemester);
  if (moduleMode) bank = bank.filter((question) => question.module === selectedModule);
  const maxCount = bank.length;
  const count = Math.max(1, Math.min(requestedCount || 5, maxCount));
  $("#quizCount").max = String(maxCount);
  const poolKey = moduleMode ? `semester:${selectedSemester}:module:${selectedModule}` : `semester:${selectedSemester}:mixed`;
  let seen = quizSeenByKey[poolKey] || [];
  let available = bank.filter((question) => !seen.includes(question.q));
  if (available.length === 0) {
    seen = [];
    available = bank;
  }
  const batchCount = Math.min(count, available.length);
  const selected = shuffle(available).slice(0, batchCount);
  quizSeenByKey[poolKey] = seen.concat(selected.map((question) => question.q));
  $("#quizCount").value = String(batchCount);
  activeQuizQuestions = selected.map((question) =>
    Object.assign({}, question, { options: shuffle(question.options) })
  );
  quizIndex = 0;
  quizScore = 0;
  quizFinished = false;
  quizAnswers.length = 0;
  renderQuiz();
}

const quizModuleNames = {
  1: [
    "Complex Numbers",
    "Hyperbolic Functions",
    "Partial Differentiation",
    "Applications",
    "Matrices",
    "Numerical Methods"
  ],
  2: [
    "Differential Equations of First Order and First Degree",
    "Linear Differential Equations with Constant Coefficients of Higher Order",
    "Beta and Gamma Functions, Differentiation under Integral Sign",
    "Multiple Integration-I",
    "Multiple Integration-II",
    "Numerical Solution of Ordinary Differential Equations and Numerical Integration"
  ]
};

function updateQuizModuleOptions() {
  const semester = Number($("#quizSemester").value);
  $("#quizModule").innerHTML = quizModuleNames[semester]
    .map((name) => `<option value="${name}">${name}</option>`)
    .join("");
  $(".quiz-meta b").textContent = semester === 1 ? "⚡ QUICK QUIZ · BSC101" : "⚡ QUICK QUIZ · BSC201";
}

$("#quizMode").addEventListener("change", () => {
  $("#quizModule").disabled = $("#quizMode").value !== "module";
  if ($("#quizMode").value === "mixed") startQuiz();
});
$("#quizSemester").addEventListener("change", () => {
  updateQuizModuleOptions();
  startQuiz();
});
$("#quizModule").addEventListener("change", startQuiz);
$("#startQuiz").addEventListener("click", startQuiz);
quizReady = true;
updateQuizModuleOptions();
startQuiz();

const practiceQuestions = {
  0: [
    { prompt: "Find the modulus of z = 5 + 12i.", question: "|z| = ?", answer: "13", explain: "√(5² + 12²) = √169 = 13." },
    { prompt: "Find the real part of (3 + 2i) + (4 − 5i).", question: "Re(z) = ?", answer: "7", explain: "The sum is 7 − 3i, so the real part is 7." },
    { prompt: "A circuit impedance is Z = 3 + j4 Ω. Find |Z|.", question: "|Z| = ?", answer: "5", explain: "The magnitude is √(3² + 4²) = 5 Ω." }
  ],
  1: [
    { prompt: "Find cosh 0.", question: "cosh 0 = ?", answer: "1", explain: "cosh 0 = (e⁰ + e⁻⁰)/2 = 1." },
    { prompt: "Separate e^(2+3i) into real and imaginary parts.", question: "Real part = ?", answer: "e^2 cos 3", explain: "e^(2+3i) = e²(cos 3 + i sin 3), so the real part is e² cos 3." },
    { prompt: "Find the principal argument of 1 + i.", question: "arg(z) = ?", answer: "pi/4", explain: "The point (1,1) lies at 45°, so θ = π/4." }
  ],
  2: [
    { prompt: "For f(x,y) = x²y + 3y, find f_x.", question: "f_x = ?", answer: "2xy", explain: "Treat y as constant; derivative of x²y is 2xy." },
    { prompt: "For f = x³y², find f_xx.", question: "f_xx = ?", answer: "6xy^2", explain: "f_x = 3x²y², so f_xx = 6xy²." },
    { prompt: "If z = x² + y², x = t and y = 2t, find dz/dt.", question: "dz/dt = ?", answer: "10t", explain: "dz/dt = 2x(1) + 2y(2) = 2t + 8t = 10t." }
  ],
  3: [
    { prompt: "For f = x² + y², classify (0,0).", question: "Type = ?", answer: "minimum", explain: "r = t = 2 and s = 0, so rt−s² > 0 and r > 0." },
    { prompt: "If y = e^(2x), find y′.", question: "y′ = ?", answer: "2e^(2x)", explain: "The chain rule gives 2e^(2x)." },
    { prompt: "For y = x sin x, find y″.", question: "y″ = ?", answer: "2cos x - xsin x", explain: "y′ = sin x + x cos x, then y″ = 2 cos x − x sin x." }
  ],
  4: [
    { prompt: "Find the determinant of [[2,1],[3,4]].", question: "det(A) = ?", answer: "5", explain: "det(A) = 2(4) − 1(3) = 5." },
    { prompt: "Find the rank of [[1,2],[2,4]].", question: "rank(A) = ?", answer: "1", explain: "The second row is twice the first, so only one independent row remains." },
    { prompt: "Solve x+y=3, x−y=1.", question: "(x,y) = ?", answer: "(2,1)", explain: "Adding gives 2x=4, so x=2; then y=1." }
  ],
  5: [
    { prompt: "For f(x)=x²−2, x₀=1.5, find x₁ by Newton–Raphson.", question: "x₁ = ?", answer: "1.4167", explain: "x₁ = 1.5 − (2.25−2)/(3) = 1.4167." },
    { prompt: "For f(x)=x²−2 with a=1,b=2, find the first Regula–Falsi estimate.", question: "x = ?", answer: "4/3", explain: "x = (1·2−2·−1)/(2−(−1)) = 4/3." },
    { prompt: "Solve 4x+y=6, x+3y=5 by Gauss–Seidel from (0,0).", question: "After one pass, y = ?", answer: "1.1667", explain: "x₁=1.5, then y₁=(5−1.5)/3=1.1667." }
  ]
};

const practiceModuleNames = ["Complex Numbers", "Hyperbolic Functions & Logarithms", "Partial Differentiation", "Applications & Successive Differentiation", "Matrices", "Numerical Methods"];
let practiceModule = 0;
let practiceIndex = 0;

function normalize(value) {
  return value.toLowerCase().replace(/\s+/g, "").replace(/π/g, "pi").replace(/√/g, "sqrt").replace(/×/g, "*");
}

function renderPractice() {
  const question = practiceQuestions[practiceModule][practiceIndex];
  $("#practiceTopic").textContent = practiceModuleNames[practiceModule].toUpperCase();
  $("#practicePrompt").textContent = question.prompt;
  $("#practiceQuestion").textContent = question.question;
  $("#practiceAnswer").value = "";
  $("#practiceFeedback").textContent = "Give it a try!";
  $("#practiceFeedback").style.color = "";
}

practiceModuleNames.forEach((name, index) => {
  const option = document.createElement("option");
  option.value = String(index);
  option.textContent = name;
  $("#practiceModule").appendChild(option);
});
$("#practiceModule").addEventListener("change", (event) => {
  practiceModule = Number(event.target.value);
  practiceIndex = 0;
  renderPractice();
});
$("#practiceForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const question = practiceQuestions[practiceModule][practiceIndex];
  const correct = normalize($("#practiceAnswer").value) === normalize(question.answer);
  $("#practiceFeedback").textContent = `${correct ? "Correct!" : `Not quite. The answer is ${question.answer}.`} ${question.explain}`;
  $("#practiceFeedback").style.color = correct ? "#26966f" : "#bd7b45";
});
$("#newPractice").addEventListener("click", () => {
  practiceIndex = (practiceIndex + 1) % practiceQuestions[practiceModule].length;
  renderPractice();
});
renderPractice();

let sprintTimer;
$("#startSprint").addEventListener("click", () => {
  clearInterval(sprintTimer);
  let seconds = 30;
  let points = 0;
  let a;
  let b;
  $("#gamePlayArea").hidden = false;
  $("#gamePlayArea").innerHTML = `<h3>⚡ Number Sprint</h3><p>Answer as many integer questions as you can in 30 seconds.</p><b id="sprintStatus">Time: 30s · Score: 0</b><h2 id="sprintQuestion"></h2><form class="game-row" id="sprintForm"><input id="sprintAnswer" type="number" placeholder="Your answer" required><button class="button primary">Submit</button></form><p id="sprintFeedback" aria-live="polite">Ready? Go!</p>`;
  const next = () => {
    a = 1 + Math.floor(Math.random() * 20);
    b = 1 + Math.floor(Math.random() * 20);
    $("#sprintQuestion").textContent = `${a} + ${b} = ?`;
    $("#sprintAnswer").value = "";
  };
  next();
  $("#sprintForm").addEventListener("submit", (event) => {
    event.preventDefault();
    if (Number($("#sprintAnswer").value) === a + b) {
      points++;
      $("#sprintFeedback").textContent = "Correct!";
    } else {
      $("#sprintFeedback").textContent = `The answer was ${a + b}. Keep going!`;
    }
    $("#sprintStatus").textContent = `Time: ${seconds}s · Score: ${points}`;
    next();
  });
  sprintTimer = setInterval(() => {
    seconds--;
    $("#sprintStatus").textContent = `Time: ${seconds}s · Score: ${points}`;
    if (seconds <= 0) {
      clearInterval(sprintTimer);
      $("#sprintQuestion").textContent = `Time's up! Score: ${points}`;
      $("#sprintForm").remove();
    }
  }, 1000);
});

$("#startComplex").addEventListener("click", () => {
  const real = Math.floor(Math.random() * 9) + 1;
  const imaginary = Math.floor(Math.random() * 9) + 1;
  $("#gamePlayArea").hidden = false;
  $("#gamePlayArea").innerHTML = `<h3>🧠 Complex Number Check</h3><p>For z = ${real} + ${imaginary}i, what is its imaginary part?</p><div class="game-row"><button class="answer-option" data-choice="${real}">${real}</button><button class="answer-option" data-choice="${imaginary}">${imaginary}</button><button class="answer-option" data-choice="${imaginary}i">${imaginary}i</button></div><p id="complexFeedback" aria-live="polite">Choose one answer.</p>`;
  $$("#gamePlayArea [data-choice]").forEach((button) => button.addEventListener("click", () => {
    $("#complexFeedback").textContent = button.dataset.choice === String(imaginary)
      ? "Correct! The imaginary part is the coefficient of i."
      : `Not quite. The imaginary part is ${imaginary}.`;
  }));
});

$("#startDerivative").addEventListener("click", () => {
  const coefficient = Math.floor(Math.random() * 5) + 1;
  const power = Math.floor(Math.random() * 3) + 2;
  const otherCoefficient = Math.floor(Math.random() * 5) + 1;
  const answer = `${coefficient * power}x^${power - 1}`;
  const choices = [answer, `${coefficient}x^${power}`, `${otherCoefficient}x`]
    .sort(() => Math.random() - 0.5);
  $("#gamePlayArea").hidden = false;
  $("#gamePlayArea").innerHTML = `<h3>∂ Derivative Dash</h3><p>For f(x,y) = ${coefficient}x^${power} + ${otherCoefficient}y, find ∂f/∂x.</p><div class="game-row">${choices.map((choice) => `<button class="answer-option" data-choice="${choice}">${choice}</button>`).join("")}</div><p id="derivativeFeedback" aria-live="polite">Choose one answer.</p>`;
  $$("#gamePlayArea [data-choice]").forEach((button) => button.addEventListener("click", () => {
    $("#derivativeFeedback").textContent = button.dataset.choice === answer
      ? "Correct! Treat y as a constant and use the power rule."
      : `Not quite. ∂f/∂x = ${answer}.`;
  }));
});

$("#startDeterminant").addEventListener("click", () => {
  const a = Math.floor(Math.random() * 7) + 1;
  const b = Math.floor(Math.random() * 7) + 1;
  const c = Math.floor(Math.random() * 7) + 1;
  const d = Math.floor(Math.random() * 7) + 1;
  const answer = String(a * d - b * c);
  const choices = [answer, String(a * d + b * c), String(a + d - b - c)]
    .sort(() => Math.random() - 0.5);
  $("#gamePlayArea").hidden = false;
  $("#gamePlayArea").innerHTML = `<h3>▦ Determinant Drill</h3><p>Find the determinant of [[${a}, ${b}], [${c}, ${d}]].</p><div class="game-row">${choices.map((choice) => `<button class="answer-option" data-choice="${choice}">${choice}</button>`).join("")}</div><p id="determinantFeedback" aria-live="polite">Choose one answer.</p>`;
  $$("#gamePlayArea [data-choice]").forEach((button) => button.addEventListener("click", () => {
    $("#determinantFeedback").textContent = button.dataset.choice === answer
      ? "Correct! det(A) = ad − bc."
      : `Not quite. det(A) = ${a}×${d} − ${b}×${c} = ${answer}.`;
  }));
});

$("#year").textContent = new Date().getFullYear();
