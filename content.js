function getArticleText() {
  // Try multiple strategies to extract text
  const article = document.querySelector("article");
  if (article && article.innerText.trim().length > 100) {
    return article.innerText.trim();
  }

  // Try main content areas
  const mainSelectors = ['main', '[role="main"]', '.content', '#content', '.post-content', '.entry-content'];
  for (const selector of mainSelectors) {
    const element = document.querySelector(selector);
    if (element && element.innerText.trim().length > 100) {
      return element.innerText.trim();
    }
  }

  // Fallback to paragraphs
  const paragraphs = Array.from(document.querySelectorAll("p"));
  const text = paragraphs
    .filter(p => p.innerText.trim().length > 10)
    .map((p) => p.innerText.trim())
    .join("\n\n");
    
  return text || "No substantial text content found on this page.";
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === "GET_ARTICLE_TEXT") {
    try {
      const text = getArticleText();
      console.log('Content script responding with text length:', text.length);
      sendResponse({ text: text, success: true });
    } catch (error) {
      console.error('Error extracting text:', error);
      sendResponse({ text: "", success: false, error: error.message });
    }
  }
  return true; // Keep message channel open for async response
});
