package ra.apiss23.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class SecurityConfig {

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(csrf -> csrf.disable()) // tắt CSRF (cho phép Postman gửi JSON)
                .authorizeHttpRequests(auth -> auth
                        .requestMatchers("/api/**").permitAll() // cho phép truy cập API
                        .anyRequest().permitAll()
                );
        return http.build();
    }
}

