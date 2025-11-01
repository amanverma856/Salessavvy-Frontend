Frontend for SalesSavvy (local copy)

Quick steps to run locally

1. Install dependencies

   npm install

2. Start the dev server (Vite will proxy /api to the backend configured in vite.config.js):

   npm run dev

If you see `Failed to fetch` or backend errors like "Invalid CORS request":

- The frontend expects a backend at http://localhost:9090. Vite proxies calls from /api to that host.
- Ensure the Spring Boot backend is running on port 9090.

Enabling CORS on Spring Boot (suggested)

Add the following configuration to your Spring Boot backend (one of these options):

Option A — allow all origins (development only):

```java
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.CorsRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class WebConfig implements WebMvcConfigurer {
    @Override
    public void addCorsMappings(CorsRegistry registry) {
        registry.addMapping("/api/**")
                .allowedOrigins("http://localhost:5174")
                .allowedMethods("GET", "POST", "PUT", "DELETE", "OPTIONS")
                .allowCredentials(true);
    }
}
```

Option B — if using Spring Security, also permit preflight and configure CORS in your security filter chain (see Spring docs).

Testing

- With backend running, open http://localhost:5174 in your browser and use the app.
- If an API returns plain text (e.g. "Invalid CORS request"), the frontend now displays that text instead of failing to parse JSON.


Contact

If you want, I can also update other files to centralize API base URL handling or add environment variables for backend host.