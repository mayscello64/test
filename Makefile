all: hello go-hello

hello: hello.c
	gcc hello.c -o hello

go-hello: main.go
	go build -o go-hello main.go

clean:
	rm -f hello go-hello
