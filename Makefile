all: hello go-hello

hello: hello.c
	$(CC) -o hello hello.c

go-hello: main.go
	go build -o go-hello main.go

clean:
	rm -f hello go-hello

.PHONY: all clean
