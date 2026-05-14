package com.chrisepic.arts.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Contact;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.info.License;
import io.swagger.v3.oas.models.servers.Server;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.util.List;

@Configuration
public class OpenApiConfig {

    @Value("${app.host:localhost}")
    private String host;

    @Value("${server.port:8080}")
    private String port;

    @Bean
    public OpenAPI chrisEpicArtsOpenAPI() {
        Server server = new Server();
        server.setUrl(String.format("http://%s:%s", host, port));
        server.setDescription("Development Server");

        Contact contact = new Contact();
        contact.setName("ChrisEpic Arts Team");
        contact.setEmail("support@chrisepic.com");
        contact.setUrl("https://chrisepic.com");

        License license = new License();
        license.setName("Apache 2.0");
        license.setUrl("https://www.apache.org/licenses/LICENSE-2.0.html");

        Info info = new Info()
                .title("ChrisEpic Arts API")
                .version("1.0.0")
                .description("Enterprise Art Marketplace Platform API")
                .contact(contact)
                .license(license);

        return new OpenAPI()
                .info(info)
                .servers(List.of(server));
    }
}
