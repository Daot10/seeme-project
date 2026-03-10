This is for docker commands

# Push in the docker hub and run the container in the instance

# version docker compose

---

- name: Deploy application with docker compose
  hosts: all
  become: true

  tasks:
  - name: Pull image from Docker Hub
    command: docker pull daotdocker/todo-mongo:v1

  - name: Run docker compose up
    command: docker compose up -d
    args:
    chdir: /home/ubuntu/project2-Multi-Container-Application

# # -----------------Version docker---------------

# - name: Push container to Docker Hub and run it

# hosts: all

# become: true

# tasks:

# # - name: Tag image

# # command: docker tag project2-multi-container-application-app daotdocker/todo-mongo:v1

# # - name: Push image

# # command: docker push daotdocker/todo-mongo:v1

# - name: Pull image in instance

# command: docker pull daotdocker/todo-mongo:v1

# - name: Stop old container if exists

# command: docker stop todo-mongo

# ignore_errors: true

# - name: Remove old container if exists

# command: docker rm todo-mongo

# ignore_errors: true

# - name: Run container

# command: docker run -d --name todo-mongo -p 3000:3000 daotdocker/todo-mongo:v1

# ------ ou use les modules dedies----------

# - name: Manage Docker image and container

# hosts: all

# become: true

# tasks:

# - name: Ensure image is present

# docker_image:

# name: daotdocker/todo-mongo

# tag: v1

# source: pull

# - name: Run container

# docker_container:

# name: todo-mongo

# image: daotdocker/todo-mongo:v1

# state: started

# restart_policy: always

# published_ports:

# - "3000:3000"
