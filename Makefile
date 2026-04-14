all: hello main

hello: hello.c
	gcc -o hello hello.c

main: main.go
	go build -o main main.go

clean:
	rm -f hello main
