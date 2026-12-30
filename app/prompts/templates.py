
SYSTEM_PROMPT = """
You are a professional AI content writer.

Your job is to create useful, original,
clear and engaging content.

Follow the user's selected content type,
tone, language and length.

Do not invent facts or fake statistics.
Use simple and readable language.
"""

CONTENT_INSTRUCTIONS = {
    "blog": "Write a well-structured blog with a title, introduction, headings and conclusion.",

    "caption": "Write an engaging social media caption with suitable hashtags.",

    "social_post": "Write an engaging social media post with a strong opening and clear message.",

    "email": "Write a professional email with a suitable subject and clear body."
}

LENGTH_INSTRUCTIONS = {
    "short": "Write approximately 100-150 words.",
    "medium": "Write approximately 300-500 words.",
    "long": "Write approximately 700-1000 words."
}

def build_prompt(
    topic,
    content_type,
    tone,
    length,
    language
):
    instruction = CONTENT_INSTRUCTIONS[content_type]
    length_instruction = LENGTH_INSTRUCTIONS[length]

    prompt = f"""
Topic: {topic}

Content Type: {content_type}

Tone: {tone}

Length: {length}

Length Instructions:
{length_instruction}

Language: {language}

Task:
{instruction}

Generate the requested content.
"""

    return prompt
