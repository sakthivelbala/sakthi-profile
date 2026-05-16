# Use the official, lightweight Nginx Alpine image
FROM nginx:alpine

# Copy the static built files from the host to the Nginx HTML directory
COPY build /usr/share/nginx/html

# Replace the default Nginx configuration to support React Router (SPA routing)
RUN rm /etc/nginx/conf.d/default.conf
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

# Expose port 80 to the outside world
EXPOSE 80

# Start Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
