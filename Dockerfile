# Use a lightweight Nginx image to serve static files
FROM nginx:alpine

# Copy the static website to the default Nginx public directory
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 8000

# Nginx runs in foreground by default
CMD ["nginx", "-g", "daemon off;"]
