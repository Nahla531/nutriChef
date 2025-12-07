package com.nutriChef.api;

import com.nutriChef.api.config.SpoonacularConfig;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(SpoonacularConfig.class)
public class NutriChefApplication {

	public static void main(String[] args) {
		SpringApplication.run(NutriChefApplication.class, args);
	}

}
