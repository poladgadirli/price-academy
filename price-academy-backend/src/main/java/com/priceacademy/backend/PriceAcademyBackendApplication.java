package com.priceacademy.backend;

import com.priceacademy.backend.config.AdminProperties;
import com.priceacademy.backend.config.JwtProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties({
		AdminProperties.class,
		JwtProperties.class
})
public class PriceAcademyBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(PriceAcademyBackendApplication.class, args);
	}
}