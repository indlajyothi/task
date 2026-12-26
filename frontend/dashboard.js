// ==========================================================
// WORKSIM AI - DASHBOARD.JS
// ==========================================================

// Render Backend URL
const API_BASE_URL = "https://worksim-ai-backend.onrender.com";

function getWorkSimToken() {
    return (
        sessionStorage.getItem("worksim_token") ||
        localStorage.getItem("worksim_token") ||
        ""
    );
}

document.addEventListener("DOMContentLoaded", () => {

    // ======================================================
    // USER INFORMATION
    // ======================================================

    let user = null;

    try {
        user = JSON.parse(
            sessionStorage.getItem("worksim_user") ||
            localStorage.getItem("worksim_user") ||
            "null"
        );
    } catch (error) {
        console.error("Could not read saved user information:", error);
    }

    const token = getWorkSimToken();

    if (!user || !token) {
        window.location.href = "login.html";
        return;
    }

    const $ = (id) => document.getElementById(id);

    const displayName = user.name || "Learner";

    if ($("sidebarName")) $("sidebarName").textContent = displayName;
    if ($("topName")) $("topName").textContent = displayName;

    if ($("welcomeName")) {
        $("welcomeName").textContent = `Welcome back, ${displayName}!`;
    }

    if ($("xpValue")) $("xpValue").textContent = `${user.xp || 0} XP`;
    if ($("levelValue")) $("levelValue").textContent = user.level || 1;


    // ======================================================
    // INDUSTRIES AND COMPANIES
    // ======================================================

    const organizations = {
        Technology: [
            ["Google", "🔎", "Technology"],
            ["Microsoft", "🪟", "Technology"],
            ["Meta", "∞", "Technology"],
            ["Amazon", "📦", "Technology"],
            ["TCS", "🏢", "Technology"],
            ["Infosys", "💠", "Technology"],
            ["Wipro", "🔷", "Technology"]
        ],

        Healthcare: [
            ["Apollo Hospitals", "🏥", "Healthcare"],
            ["Fortis", "❤️", "Healthcare"],
            ["AIIMS", "⚕️", "Healthcare"],
            ["Manipal Hospitals", "🩺", "Healthcare"]
        ],

        Finance: [
            ["HDFC Bank", "🏦", "Finance"],
            ["ICICI Bank", "💳", "Finance"],
            ["State Bank of India", "🏛️", "Finance"],
            ["Axis Bank", "💰", "Finance"]
        ],

        Retail: [
            ["Amazon", "📦", "Retail"],
            ["Flipkart", "🛒", "Retail"],
            ["Reliance Retail", "🏬", "Retail"],
            ["Walmart", "🛍️", "Retail"]
        ],

        Marketing: [
            ["WPP", "📢", "Marketing"],
            ["Ogilvy", "✏️", "Marketing"],
            ["Dentsu", "📣", "Marketing"],
            ["Publicis", "🎯", "Marketing"]
        ],

        Manufacturing: [
            ["Tata Motors", "🚘", "Manufacturing"],
            ["Mahindra", "🚜", "Manufacturing"],
            ["Bosch", "⚙️", "Manufacturing"],
            ["L&T", "🏗️", "Manufacturing"]
        ]
    };


    // ======================================================
    // THREE MISSIONS PER INDUSTRY
    // ======================================================

    const tasks = {

        Technology: [
            {
                title: "Mission 1: Build a Smart Search Feature",
                description: "Create a smart search experience inspired by modern technology products.",
                requirements: [
                    "Analyze common search queries.",
                    "Design a user-friendly search interface.",
                    "Implement search functionality.",
                    "Explain your solution."
                ]
            },
            {
                title: "Mission 2: Develop a User Dashboard",
                description: "Build a responsive dashboard for a technology product.",
                requirements: [
                    "Design a clean dashboard layout.",
                    "Display user profile information.",
                    "Add interactive dashboard components.",
                    "Explain your design and implementation."
                ]
            },
            {
                title: "Mission 3: Create an AI Support System",
                description: "Design a basic AI-powered customer support experience.",
                requirements: [
                    "Design a chat interface.",
                    "Implement user message handling.",
                    "Display automated responses.",
                    "Explain how the support system works."
                ]
            }
        ],

        Healthcare: [
            {
                title: "Mission 1: Patient Appointment System",
                description: "Design a patient appointment booking experience.",
                requirements: [
                    "Create a patient registration interface.",
                    "Add doctor selection.",
                    "Implement appointment booking.",
                    "Explain the workflow."
                ]
            },
            {
                title: "Mission 2: Patient Records Dashboard",
                description: "Create a healthcare dashboard for managing patient information.",
                requirements: [
                    "Design a patient records interface.",
                    "Display patient information clearly.",
                    "Add search and filtering.",
                    "Explain privacy considerations."
                ]
            },
            {
                title: "Mission 3: Hospital Management System",
                description: "Create a basic hospital management experience.",
                requirements: [
                    "Design a hospital dashboard.",
                    "Add department information.",
                    "Create appointment status tracking.",
                    "Explain the system workflow."
                ]
            }
        ],

        Finance: [
            {
                title: "Mission 1: Personal Finance Tracker",
                description: "Create an application to track personal income and expenses.",
                requirements: [
                    "Design an expense entry interface.",
                    "Add income and expense categories.",
                    "Calculate the remaining balance.",
                    "Explain your solution."
                ]
            },
            {
                title: "Mission 2: Banking Dashboard",
                description: "Build a digital banking dashboard.",
                requirements: [
                    "Display account balance using sample data.",
                    "Design transaction history.",
                    "Add transaction categories.",
                    "Explain the dashboard."
                ]
            },
            {
                title: "Mission 3: Financial Insights Tool",
                description: "Create a tool that provides basic spending insights.",
                requirements: [
                    "Analyze sample expense data.",
                    "Display spending charts.",
                    "Identify major expense categories.",
                    "Suggest ways to save money."
                ]
            }
        ],

        Retail: [
            {
                title: "Mission 1: E-commerce Product Page",
                description: "Build a product page for an online shopping platform.",
                requirements: [
                    "Display product details.",
                    "Add product images and pricing.",
                    "Create an add-to-cart interaction.",
                    "Explain the shopping experience."
                ]
            },
            {
                title: "Mission 2: Shopping Cart System",
                description: "Develop a shopping cart experience.",
                requirements: [
                    "Add products to the cart.",
                    "Update product quantities.",
                    "Calculate the total price.",
                    "Explain cart functionality."
                ]
            },
            {
                title: "Mission 3: Order Tracking System",
                description: "Build an order tracking interface.",
                requirements: [
                    "Display order details.",
                    "Show delivery status.",
                    "Create a tracking timeline.",
                    "Explain the tracking workflow."
                ]
            }
        ],

        Marketing: [
            {
                title: "Mission 1: Digital Marketing Campaign",
                description: "Create a digital marketing campaign for a product.",
                requirements: [
                    "Identify the target audience.",
                    "Create a campaign strategy.",
                    "Design social media content.",
                    "Define success metrics."
                ]
            },
            {
                title: "Mission 2: Social Media Strategy",
                description: "Develop a social media growth strategy.",
                requirements: [
                    "Choose suitable social platforms.",
                    "Prepare a content calendar.",
                    "Create sample posts.",
                    "Explain audience engagement."
                ]
            },
            {
                title: "Mission 3: Campaign Performance Report",
                description: "Analyze a sample marketing campaign.",
                requirements: [
                    "Review sample campaign metrics.",
                    "Calculate engagement rate.",
                    "Identify successful content.",
                    "Suggest improvements."
                ]
            }
        ],

        Manufacturing: [
            {
                title: "Mission 1: Inventory Tracking System",
                description: "Create a basic inventory tracking solution.",
                requirements: [
                    "Display inventory items.",
                    "Track available quantities.",
                    "Identify low-stock items.",
                    "Explain the inventory workflow."
                ]
            },
            {
                title: "Mission 2: Production Monitoring Dashboard",
                description: "Build a production monitoring dashboard.",
                requirements: [
                    "Display production targets.",
                    "Track completed units.",
                    "Show production status.",
                    "Explain the dashboard."
                ]
            },
            {
                title: "Mission 3: Quality Control System",
                description: "Create a basic quality inspection system.",
                requirements: [
                    "Create an inspection form.",
                    "Record sample inspection results.",
                    "Identify defective items.",
                    "Explain quality control."
                ]
            }
        ]
    };


    // ======================================================
    // APPLICATION VARIABLES
    // ======================================================

    let selectedIndustry = "Technology";
    let selectedCompany = null;
    let currentTaskNumber = 1;
    let taskStarted = false;
    let selectedFile = null;

    let currentProgress = {
        completed_tasks: [],
        unlocked_task: 1
    };

    const companyGrid = $("companyGrid");
    const industryGrid = $("industryGrid");


    // ======================================================
    // MISSION CARD STYLES
    // ======================================================

    const missionStyle = document.createElement("style");

    missionStyle.textContent = `
        #missionCards {
            display: grid;
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 16px;
            margin: 20px 0;
        }

        .mission-card {
            padding: 20px;
            border: 1px solid rgba(255, 255, 255, 0.12);
            border-radius: 16px;
            background: rgba(255, 255, 255, 0.04);
            color: white;
            text-align: left;
            min-height: 145px;
            transition: 0.25s ease;
        }

        .mission-card.unlocked {
            border-color: #a78bfa;
            background: rgba(139, 92, 246, 0.14);
            cursor: pointer;
        }

        .mission-card.completed {
            border-color: #22c55e;
            background: rgba(34, 197, 94, 0.10);
        }

        .mission-card.locked {
            opacity: 0.55;
            cursor: not-allowed;
        }

        .mission-card.unlocked:hover {
            transform: translateY(-4px);
            box-shadow: 0 8px 25px rgba(139, 92, 246, 0.2);
        }

        .mission-card h3 {
            font-size: 16px;
            margin: 10px 0;
        }

        .mission-card p {
            font-size: 13px;
            color: #c4c4d4;
        }

        .mission-status {
            display: inline-block;
            font-size: 12px;
            font-weight: bold;
            padding: 5px 10px;
            border-radius: 20px;
            background: rgba(255, 255, 255, 0.1);
        }

        @media (max-width: 700px) {
            #missionCards {
                grid-template-columns: 1fr;
            }
        }
    `;

    document.head.appendChild(missionStyle);


    // ======================================================
    // CREATE MISSION CARD CONTAINER
    // ======================================================

    const missionsSection = $("missions");

    const missionCards = document.createElement("div");
    missionCards.id = "missionCards";

    const missionHeading = document.createElement("h3");
    missionHeading.textContent = "Your Mission Journey";
    missionHeading.style.margin = "20px 0 10px";

    if (missionsSection) {
        missionsSection.prepend(missionCards);
        missionsSection.prepend(missionHeading);
    }


    // ======================================================
    // RENDER MISSION CARDS
    // ======================================================

    function renderMissionCards(industry, company, progress) {

        missionCards.innerHTML = "";

        const completed = Array.isArray(progress.completed_tasks)
            ? progress.completed_tasks.map(Number)
            : [];

        const unlocked = Number(progress.unlocked_task || 1);
        const industryTasks = tasks[industry] || [];

        industryTasks.forEach((task, index) => {

            const missionNumber = index + 1;

            let status = "locked";
            let statusText = "🔒 Locked";

            if (completed.includes(missionNumber)) {
                status = "completed";
                statusText = "✓ Completed";
            } else if (missionNumber === unlocked) {
                status = "unlocked";
                statusText = "🔓 Unlocked";
            }

            const card = document.createElement("div");
            card.className = `mission-card ${status}`;

            const heading = document.createElement("h3");
            heading.textContent = `Mission ${missionNumber}`;

            const title = document.createElement("p");
            title.textContent = task.title.replace(/^Mission \d+:\s*/, "");

            const badge = document.createElement("span");
            badge.className = "mission-status";
            badge.textContent = statusText;

            card.append(heading, title, badge);

            if (status === "unlocked") {

                card.addEventListener("click", () => {

                    if ($("taskTitle")) {
                        $("taskTitle").scrollIntoView({
                            behavior: "smooth",
                            block: "center"
                        });
                    }

                });

            }

            missionCards.appendChild(card);
        });
    }


    // ======================================================
    // RENDER COMPANIES
    // ======================================================

    function renderCompanies(industry) {

        if (!companyGrid) {
            console.error("companyGrid element was not found in dashboard.html");
            return;
        }

        companyGrid.innerHTML = "";

        selectedCompany = null;
        taskStarted = false;
        selectedFile = null;
        currentTaskNumber = 1;

        missionCards.innerHTML = "";

        if ($("companyDescription")) {
            $("companyDescription").textContent =
                `Organizations in ${industry}. Select one to view its practice missions.`;
        }

        if ($("taskCompany")) $("taskCompany").textContent = "";
        if ($("taskOrganization")) $("taskOrganization").textContent = "";

        if ($("taskTitle")) {
            $("taskTitle").textContent = "Select a company to view its mission";
        }

        if ($("taskDescription")) {
            $("taskDescription").textContent =
                "Choose an organization to begin your company-inspired simulation.";
        }

        if ($("taskRequirements")) {
            $("taskRequirements").innerHTML = "";
        }

        if ($("beginTaskBtn")) {
            $("beginTaskBtn").disabled = false;
            $("beginTaskBtn").textContent = "Begin Mission →";
        }

        if ($("taskFile")) $("taskFile").value = "";
        if ($("fileName")) $("fileName").textContent = "No file selected";

        if ($("submissionMessage")) {
            $("submissionMessage").textContent = "";
        }

        const companies = organizations[industry] || [];

        companies.forEach((company) => {

            const button = document.createElement("button");

            button.type = "button";
            button.className = "company-card";

            button.innerHTML = `
                <span class="company-logo">${company[1]}</span>
                <strong>${company[0]}</strong>
                <small>${company[2]} · Practice missions</small>
            `;

            button.addEventListener("click", () => {

                document.querySelectorAll(".company-card").forEach((card) => {
                    card.classList.remove("selected");
                });

                button.classList.add("selected");

                selectedCompany = company[0];

                showTask(industry, company[0]);
            });

            companyGrid.appendChild(button);
        });
    }


    // ======================================================
    // LOAD CURRENT MISSION AND PROGRESS
    // ======================================================

    async function showTask(industry, company) {

        try {

            taskStarted = false;
            selectedFile = null;

            if ($("beginTaskBtn")) {
                $("beginTaskBtn").disabled = false;
            }

            if ($("taskFile")) $("taskFile").value = "";

            if ($("fileName")) {
                $("fileName").textContent = "No file selected";
            }

            const progressUrl =
                `${API_BASE_URL}/api/progress/status?industry=${encodeURIComponent(industry)}&company=${encodeURIComponent(company)}`;

            const response = await fetch(progressUrl, {

                method: "GET",

                headers: {
                    "Authorization": `Bearer ${token}`
                }

            });

            const progress = await response.json();

            if (!response.ok) {
                throw new Error(
                    progress.message || "Could not load mission progress."
                );
            }

            currentProgress = progress;

            currentProgress.completed_tasks =
                Array.isArray(progress.completed_tasks)
                    ? progress.completed_tasks
                    : [];

            currentTaskNumber = Number(progress.unlocked_task || 1);

            renderMissionCards(industry, company, currentProgress);

            const industryTasks = tasks[industry] || [];
            const task = industryTasks[currentTaskNumber - 1];

            if ($("taskCompany")) {
                $("taskCompany").textContent =
                    `${industry.toUpperCase()} · ${company}`;
            }

            if ($("taskOrganization")) {
                $("taskOrganization").textContent = company;
            }

            if ($("completedTasks")) {
                $("completedTasks").textContent =
                    currentProgress.completed_tasks.length;
            }

            if ($("totalTasks")) {
                $("totalTasks").textContent = "3";
            }

            const percentage = Math.round(
                (currentProgress.completed_tasks.length / 3) * 100
            );

            if ($("performancePercent")) {
                $("performancePercent").textContent = `${percentage}%`;
            }

            if ($("progressBar")) {
                $("progressBar").style.width = `${percentage}%`;
            }

            if (!task) {

                if ($("taskTitle")) {
                    $("taskTitle").textContent = "All Missions Completed! 🎉";
                }

                if ($("taskDescription")) {
                    $("taskDescription").textContent =
                        "Congratulations! You have completed all three missions.";
                }

                if ($("taskRequirements")) {
                    $("taskRequirements").innerHTML = "";
                }

                if ($("agentStatus")) {
                    $("agentStatus").textContent =
                        "All missions completed. Excellent work!";
                }

                if ($("beginTaskBtn")) {
                    $("beginTaskBtn").textContent = "Missions Completed ✓";
                    $("beginTaskBtn").disabled = true;
                }

                return;
            }

            if ($("taskTitle")) {
                $("taskTitle").textContent = task.title;
            }

            if ($("taskDescription")) {
                $("taskDescription").textContent = task.description;
            }

            const requirementsList = $("taskRequirements");

            if (requirementsList) {

                requirementsList.innerHTML = "";

                task.requirements.forEach((requirement) => {

                    const item = document.createElement("li");
                    item.textContent = requirement;

                    requirementsList.appendChild(item);

                });

            }

            if ($("agentStatus")) {
                $("agentStatus").textContent =
                    `Mission ${currentTaskNumber} of 3 · Passing score: 75`;
            }

            if ($("beginTaskBtn")) {
                $("beginTaskBtn").textContent = "Begin Mission →";
            }

            if ($("submissionMessage")) {
                $("submissionMessage").textContent = "";
            }

            if ($("missions")) {
                $("missions").scrollIntoView({
                    behavior: "smooth"
                });
            }

        } catch (error) {

            console.error("Task loading error:", error);

            if ($("agentStatus")) {
                $("agentStatus").textContent =
                    error.message || "Could not load mission progress.";
            }

        }
    }


    // ======================================================
    // INDUSTRY SELECTION
    // ======================================================

    if (industryGrid) {

        industryGrid.addEventListener("click", (event) => {

            const button = event.target.closest(".industry-card");

            if (!button) return;

            document.querySelectorAll(".industry-card").forEach((card) => {
                card.classList.remove("selected");
            });

            button.classList.add("selected");

            selectedIndustry = button.dataset.industry;

            renderCompanies(selectedIndustry);

        });

    } else {

        console.error("industryGrid element was not found in dashboard.html");

    }


    // ======================================================
    // BEGIN MISSION
    // ======================================================

    if ($("beginTaskBtn")) {

        $("beginTaskBtn").addEventListener("click", () => {

            if (!selectedCompany) {
                alert("Please select an industry and company first.");
                return;
            }

            if (currentTaskNumber > 3) return;

            taskStarted = true;

            if ($("agentStatus")) {
                $("agentStatus").textContent =
                    `Mission ${currentTaskNumber} started. Complete your work and submit it for AI evaluation.`;
            }

            $("beginTaskBtn").textContent = "Mission Started ✓";

            if ($("submission")) {
                $("submission").scrollIntoView({
                    behavior: "smooth"
                });
            }

        });

    }


    // ======================================================
    // FILE SELECTION
    // ======================================================

    if ($("taskFile")) {

        $("taskFile").addEventListener("change", (event) => {

            selectedFile = event.target.files[0] || null;

            if ($("fileName")) {
                $("fileName").textContent = selectedFile
                    ? selectedFile.name
                    : "No file selected";
            }

        });

    }


    // ======================================================
    // SUBMIT WORK AND GET AI EVALUATION
    // ======================================================

    if ($("submitTaskBtn")) {

        $("submitTaskBtn").addEventListener("click", async () => {

            const message = $("submissionMessage");
            const submitButton = $("submitTaskBtn");

            if (!taskStarted) {
                if (message) {
                    message.textContent = "Please begin a mission first.";
                }
                return;
            }

            if (!selectedCompany) {
                if (message) {
                    message.textContent = "Please select a company first.";
                }
                return;
            }

            if (!selectedFile) {
                if (message) {
                    message.textContent = "Please choose your completed task file.";
                }
                return;
            }

            const allowedExtensions = ["txt", "pdf", "docx", "pptx"];

            const extension = selectedFile.name
                .split(".")
                .pop()
                .toLowerCase();

            if (!allowedExtensions.includes(extension)) {

                if (message) {
                    message.textContent =
                        "Please upload TXT, PDF, DOCX or PPTX files only.";
                }

                return;
            }

            const currentTask =
                (tasks[selectedIndustry] || [])[currentTaskNumber - 1];

            if (!currentTask) {
                if (message) {
                    message.textContent = "All missions have been completed.";
                }
                return;
            }

            const formData = new FormData();

            formData.append("file", selectedFile);
            formData.append("task_number", String(currentTaskNumber));
            formData.append("task_title", currentTask.title);
            formData.append(
                "requirements",
                JSON.stringify(currentTask.requirements)
            );
            formData.append("industry", selectedIndustry);
            formData.append("company", selectedCompany);

            submitButton.disabled = true;
            submitButton.textContent = "Evaluating...";

            if (message) {
                message.textContent =
                    "Your work has been submitted. WorkSim AI is evaluating it...";
            }

            if ($("agentStatus")) {
                $("agentStatus").textContent =
                    "AI Evaluation Agent is reviewing your submission.";
            }

            try {

                const response = await fetch(
                    `${API_BASE_URL}/api/agents/evaluate`,
                    {
                        method: "POST",

                        headers: {
                            "Authorization": `Bearer ${token}`
                        },

                        body: formData
                    }
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(data.message || "Evaluation failed.");
                }

                const evaluation = data.evaluation || {};
                const progress = data.progress || {};

                const passed = Boolean(
                    progress.passed !== undefined
                        ? progress.passed
                        : evaluation.passed
                );

                const strengths = Array.isArray(evaluation.strengths)
                    ? evaluation.strengths
                    : [];

                const improvements = Array.isArray(evaluation.improvements)
                    ? evaluation.improvements
                    : [];

                let feedbackText =
                    `AI Evaluation Score: ${evaluation.score || 0}/100\n\n`;

                feedbackText +=
                    `Result: ${passed ? "PASS" : "NEEDS IMPROVEMENT"}\n\n`;

                feedbackText +=
                    `Feedback: ${evaluation.feedback || "No feedback available."}\n\n`;

                feedbackText +=
                    "Strengths:\n" +
                    (
                        strengths.length
                            ? strengths.map((item) => "• " + item).join("\n")
                            : "None listed"
                    );

                feedbackText +=
                    "\n\nImprovements:\n" +
                    (
                        improvements.length
                            ? improvements.map((item) => "• " + item).join("\n")
                            : "None listed"
                    );

                feedbackText +=
                    `\n\nXP Awarded: ${progress.xp_awarded || 0}`;

                if (message) {
                    message.textContent = feedbackText;
                }


                // ==============================================
                // UPDATE XP AND LEVEL
                // ==============================================

                if ($("xpValue")) {
                    $("xpValue").textContent =
                        `${progress.total_xp || user.xp || 0} XP`;
                }

                if ($("levelValue")) {
                    $("levelValue").textContent =
                        progress.level || user.level || 1;
                }

                user.xp = progress.total_xp !== undefined
                    ? progress.total_xp
                    : (user.xp || 0);

                user.level = progress.level || user.level || 1;

                if (sessionStorage.getItem("worksim_user")) {

                    sessionStorage.setItem(
                        "worksim_user",
                        JSON.stringify(user)
                    );

                } else {

                    localStorage.setItem(
                        "worksim_user",
                        JSON.stringify(user)
                    );

                }


                // ==============================================
                // UPDATE MISSION CARDS AND PROGRESS
                // ==============================================

                progress.completed_tasks =
                    Array.isArray(progress.completed_tasks)
                        ? progress.completed_tasks
                        : currentProgress.completed_tasks || [];

                progress.unlocked_task = Number(
                    progress.unlocked_task || currentTaskNumber
                );

                progress.passed = passed;

                currentProgress = progress;

                renderMissionCards(
                    selectedIndustry,
                    selectedCompany,
                    progress
                );

                const completedCount = progress.completed_tasks.length;

                const percentage = Math.round(
                    (completedCount / 3) * 100
                );

                if ($("completedTasks")) {
                    $("completedTasks").textContent = completedCount;
                }

                if ($("totalTasks")) {
                    $("totalTasks").textContent = "3";
                }

                if ($("performancePercent")) {
                    $("performancePercent").textContent = `${percentage}%`;
                }

                if ($("progressBar")) {
                    $("progressBar").style.width = `${percentage}%`;
                }


                // ==============================================
                // PASS OR RETRY
                // ==============================================

                if (passed) {

                    taskStarted = false;
                    selectedFile = null;

                    if ($("taskFile")) {
                        $("taskFile").value = "";
                    }

                    if ($("fileName")) {
                        $("fileName").textContent = "No file selected";
                    }

                    if ($("agentStatus")) {
                        $("agentStatus").textContent =
                            Number(progress.unlocked_task) > 3
                                ? "Congratulations! You completed all three missions!"
                                : `Mission passed! Mission ${progress.unlocked_task} is now unlocked.`;
                    }

                    await showTask(
                        selectedIndustry,
                        selectedCompany
                    );

                } else {

                    if ($("agentStatus")) {
                        $("agentStatus").textContent =
                            "Mission not passed yet. Improve your work and submit again.";
                    }

                }

            } catch (error) {

                console.error("Submission error:", error);

                if (message) {
                    message.textContent =
                        error.message ||
                        "Could not connect to the evaluation service.";
                }

                if ($("agentStatus")) {
                    $("agentStatus").textContent =
                        "Evaluation failed. Please check your backend and try again.";
                }

            } finally {

                submitButton.disabled = false;
                submitButton.textContent = "Submit Work";

            }

        });

    }


    // ======================================================
    // NAVIGATION ACTIVE STATE
    // ======================================================

    document.querySelectorAll(".nav-link").forEach((link) => {

        link.addEventListener("click", () => {

            document.querySelectorAll(".nav-link").forEach((item) => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    // ======================================================
    // LOGOUT
    // ======================================================

    if ($("logoutBtn")) {

        $("logoutBtn").addEventListener("click", () => {

            sessionStorage.removeItem("worksim_token");
            sessionStorage.removeItem("worksim_user");

            localStorage.removeItem("worksim_token");
            localStorage.removeItem("worksim_user");

            window.location.href = "login.html";

        });

    }


    // ======================================================
    // INITIAL DASHBOARD DISPLAY
    // ======================================================

    const defaultIndustryButton = document.querySelector(
        '.industry-card[data-industry="Technology"]'
    );

    if (defaultIndustryButton) {
        defaultIndustryButton.classList.add("selected");
    }

    renderCompanies(selectedIndustry);

    if ($("totalTasks")) {
        $("totalTasks").textContent = "3";
    }

    if ($("completedTasks")) {
        $("completedTasks").textContent = "0";
    }

    if ($("performancePercent")) {
        $("performancePercent").textContent = "0%";
    }

    if ($("progressBar")) {
        $("progressBar").style.width = "0%";
    }


    // ======================================================
    // WORKSIM AI CHAT INTEGRATION
    // ======================================================

    const chatInput = $("chatInput");
    const sendChatBtn = $("sendChatBtn");
    const chatMessages = $("chatMessages");


    function addChatMessage(messageText, sender) {

        const wrapper = document.createElement("div");
        wrapper.className = `chat-message ${sender}-message`;

        const avatar = document.createElement("div");
        avatar.className = "message-avatar";

        avatar.textContent = sender === "user" ? "You" : "✦";

        const content = document.createElement("div");
        content.className = "message-content";

        const name = document.createElement("strong");

        name.textContent = sender === "user"
            ? "You"
            : "WorkSim AI";

        const paragraph = document.createElement("p");
        paragraph.textContent = messageText;

        content.append(name, paragraph);
        wrapper.append(avatar, content);

        chatMessages.appendChild(wrapper);

        chatMessages.scrollTop = chatMessages.scrollHeight;

        return paragraph;
    }


    async function sendMessage() {

        const messageText = chatInput.value.trim();

        if (!messageText || sendChatBtn.disabled) return;

        addChatMessage(messageText, "user");

        chatInput.value = "";
        sendChatBtn.disabled = true;

        const waitingMessage = addChatMessage("Thinking...", "ai");

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/agents/chat`,
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${token}`
                    },

                    body: JSON.stringify({
                        message: messageText
                    })
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {

                waitingMessage.textContent =
                    data.message ||
                    "AI could not respond. Please try again.";

            } else {

                waitingMessage.textContent =
                    data.reply || "No reply was returned.";

            }

        } catch (error) {

            console.error("Chat error:", error);

            waitingMessage.textContent =
                "Cannot connect to WorkSim AI. Please try again.";

        } finally {

            sendChatBtn.disabled = false;
            chatInput.focus();

        }

    }


    if (chatInput && sendChatBtn && chatMessages) {

        sendChatBtn.addEventListener("click", sendMessage);

        chatInput.addEventListener("keydown", (event) => {

            if (event.key === "Enter") {
                event.preventDefault();
                sendMessage();
            }

        });

    }


    // ======================================================
    // WORKSIM AI LEADERBOARD INTEGRATION
    // ======================================================

    const leaderboardList = $("leaderboardList");


    async function loadLeaderboard() {

        if (!leaderboardList) return;

        try {

            const response = await fetch(
                `${API_BASE_URL}/api/leaderboard`,
                {
                    method: "GET"
                }
            );

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(
                    data.message || "Unable to load leaderboard."
                );
            }

            if (
                !Array.isArray(data.leaderboard) ||
                data.leaderboard.length === 0
            ) {

                leaderboardList.innerHTML =
                    '<p class="leaderboard-loading">No players yet. Complete tasks to earn XP!</p>';

                return;
            }

            leaderboardList.innerHTML = "";

            data.leaderboard.forEach((player) => {

                const row = document.createElement("div");
                row.className = "leaderboard-row";

                const rank = document.createElement("span");
                rank.className = "leaderboard-rank";
                rank.textContent = `#${player.rank}`;

                const name = document.createElement("span");
                name.className = "leaderboard-player";
                name.textContent = player.name || "Learner";

                const level = document.createElement("span");
                level.textContent = `Level ${player.level || 1}`;

                const xp = document.createElement("span");
                xp.className = "leaderboard-xp";
                xp.textContent = `${player.xp || 0} XP`;

                row.append(rank, name, level, xp);

                leaderboardList.appendChild(row);

            });

        } catch (error) {

            console.error("Leaderboard error:", error);

            leaderboardList.innerHTML =
                '<p class="leaderboard-loading">Could not load rankings. Please check the backend.</p>';

        }

    }

    loadLeaderboard();

});