all: hello go-hello

hello:
	gcc hello.c -o hello

go-hello:
	go build -o go-hello main.go

clean:
	rm -f hello go-hello
