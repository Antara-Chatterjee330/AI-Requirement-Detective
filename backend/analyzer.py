
# AI Requirement Detective
# Enhanced Requirement Analysis Engine

VAGUE_TERMS = [
    "fast", "secure", "easy to use", "user-friendly",
    "large scale", "high performance", "reliable",
    "efficient", "robust", "scalable"
]

FUNCTIONAL_KEYWORDS = {
    "register": "User Registration",
    "registration": "User Registration",
    "login": "User Login",
    "log in": "User Login",
    "sign in": "User Login",
    "complaint": "Complaint Management",
    "payment": "Payment Processing",
    "track": "Application Tracking",
    "notification": "Notification System",
    "report": "Report Generation",
    "search": "Search Functionality",
    "upload": "File Upload",
    "download": "File Download",
    "dashboard": "Dashboard Management",
    "manage": "Data Management",
    "book": "Booking Management",
    "feedback": "Feedback Management"
}

NON_FUNCTIONAL_KEYWORDS = {
    "performance": "Performance",
    "response time": "Response Time",
    "secure": "Security",
    "security": "Security",
    "reliable": "Reliability",
    "scalable": "Scalability",
    "availability": "Availability",
    "accessible": "Accessibility",
    "usability": "Usability",
    "backup": "Backup and Recovery"
}


def analyze_requirements(description):

    text = description.lower()

    # 1. Functional Requirements
    functional = []

    for keyword, requirement in FUNCTIONAL_KEYWORDS.items():
        if keyword in text and requirement not in functional:
            functional.append(requirement)

    # 2. Non-functional Requirements
    non_functional = []

    for keyword, requirement in NON_FUNCTIONAL_KEYWORDS.items():
        if keyword in text and requirement not in non_functional:
            non_functional.append(requirement)

    # 3. Combined Requirements
    requirements = functional + non_functional

    # 4. Ambiguity Detection
    ambiguities = []

    for term in VAGUE_TERMS:
        if term in text:
            ambiguities.append({
                "term": term,
                "issue": f"The term '{term}' is not measurable or clearly defined.",
                "suggestion": f"Specify measurable criteria for '{term}'."
            })

    # 5. Missing Information
    checks = {
        "User Roles": ["admin", "user", "customer", "role"],
        "Authentication Method": ["login", "authentication", "password"],
        "Expected User Traffic": ["concurrent users", "users"],
        "Data Retention Policy": ["retention", "delete data"],
        "Backup Strategy": ["backup", "recovery"],
        "Notification Details": ["notification", "email", "sms"]
    }

    missing_information = []

    for item, keywords in checks.items():
        if not any(word in text for word in keywords):
            missing_information.append(item)

    # 6. Risk Assessment
    risks = []

    if "User Roles" in missing_information:
        risks.append({
            "issue": "User permissions are not clearly defined.",
            "priority": "High",
            "recommendation": "Define user roles and their permissions."
        })

    if "Expected User Traffic" in missing_information:
        risks.append({
            "issue": "Expected system traffic is not specified.",
            "priority": "Medium",
            "recommendation": "Define expected concurrent users."
        })

    if "Data Retention Policy" in missing_information:
        risks.append({
            "issue": "Data retention policy is missing.",
            "priority": "Medium",
            "recommendation": "Specify how long data should be stored."
        })

    if "Backup Strategy" in missing_information:
        risks.append({
            "issue": "Backup and recovery strategy is missing.",
            "priority": "High",
            "recommendation": "Define backup frequency and recovery procedures."
        })

    if len(ambiguities) >= 3:
        risks.append({
            "issue": "Multiple vague requirements may cause development problems.",
            "priority": "High",
            "recommendation": "Replace vague terms with measurable criteria."
        })
    elif ambiguities:
        risks.append({
            "issue": "Some requirements are ambiguous.",
            "priority": "Medium",
            "recommendation": "Clarify the vague requirements."
        })

    # 7. Clarification Questions
    questions = []

    question_map = {
        "User Roles": "What different user roles are required?",
        "Authentication Method": "Which authentication method should be used?",
        "Expected User Traffic": "How many concurrent users should the system support?",
        "Data Retention Policy": "How long should user data be stored?",
        "Backup Strategy": "How frequently should backups be created?",
        "Notification Details": "Should notifications be sent through email, SMS or in-app messages?"
    }

    for item in missing_information:
        if item in question_map:
            questions.append(question_map[item])

    for ambiguity in ambiguities:
        questions.append(
            f"Can you define measurable criteria for '{ambiguity['term']}'?"
        )

    # 8. Final Result
    return {
        "requirements": requirements,
        "functional_requirements": functional,
        "non_functional_requirements": non_functional,
        "ambiguities": ambiguities,
        "missing_information": missing_information,
        "risks": risks,
        "questions": questions
    }
