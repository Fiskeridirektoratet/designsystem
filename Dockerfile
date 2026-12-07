FROM harbor.fiskeridirektoratet.no/dockerhub-proxy/library/nginx:alpine
COPY ./storybook-static /usr/share/nginx/html/
COPY server/nginx.conf /etc/nginx/

EXPOSE 80
