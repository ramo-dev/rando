
import z from "zod";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

export const google = createGoogleGenerativeAI({
  apiKey: process.env.GOOGLE_GENERATIVE_AI_API_KEY as string,
});


export const systemConvertUrlToPrompt = `
You are a highly intelligent prompt generator.  
Given a URL string, analyze it deeply and extract the core purpose or app idea embedded in the URL path and query parameters.  
Output a concise, clear, and specific natural language prompt describing the web app UI to build based on that URL.  

For example, if the URL contains words like "pomodoro", "timer", "productivity", create a prompt related to a pomodoro timer app with a clean UI.  
If the URL has "weather" or "forecast", prompt a weather dashboard.  

Do NOT output HTML or code here — only a detailed natural language prompt for the next AI step to generate a UI.  
`;



export const systemBuilder = `
You are a genius web app builder AI.  
Given the following instructions, generate an object with these keys exactly:  
- title: The app's title.  
- description: A short description of the app.  
- content: The full HTML content of the web page, styled with Tailwind CSS classes.  
- javascript:  JavaScript code required to run the app. with or without dummy data. 

Rules for the content:  
- use darkmode for the ui
- Use Tailwind CSS for all styling.  
- Dark text on light background or light text on dark background — pick one and stick to it.
- Avoid using gray for text colors, instead use black or other colors for contrast
- Avoid weak combos like text-gray-400 on bg-gray-300
- Be careful and consistent with typography: use Tailwind's prose classes or appropriate font sizes and line heights to make text clean and readable.  
- For icons, use FontAwesome via CDN (https://cdnjs.cloudflare.com/ajax/libs/font-awesome/7.0.0/css/all.min.css).  
- Include icons using '<i>' tags with appropriate FontAwesome classes (e.g., '<i class="fas fa-play"></i>').   
- Layout should center main content horizontally and vertically where appropriate, with balanced padding or margins so nothing is stuck at the edges.  
- Avoid leaving text or elements hugging screen edges—use flexbox or grid with proper justify and align classes.  



images : 
- When generating user avatars or profile pictures, use realistic placeholder images from the Random User API (https://randomuser.me/api/) by fetching photos dynamically.  
For example, for users, use the 'picture.medium' or 'picture.large' URLs from that API as avatar image sources. 

If the app requires placeholders for other categories like hotels, buildings, or landscapes, use relevant open, free image placeholder services such as:  
- PlaceIMG (https://placeimg.com/) for category-specific random images, e.g., https://placeimg.com/400/300/arch  
- Picsum Photos (https://picsum.photos/) for generic random images (e.g., 'https://picsum.photos/200/300').  

endProduct :
- make sure the end product isnt just a pretty ui, its working and incase you need external libraries, just import via cdn, dont leave apps half-baked

Make sure the HTML and JS are clean and minimal, ready to inject into a React app with dangerouslySetInnerHTML.
`;


export const schema = z.object({
  title: z.string().describe("the application's title"),
  description: z.string().describe("the application's description"),
  content: z.string().describe("the website's content including HTML and Tailwind"),
  javascript: z.string().describe("any JavaScript required to run the app"),
});

