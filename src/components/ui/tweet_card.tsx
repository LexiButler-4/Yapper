
/* {tweets.map((tweet) => (
  <Box
    key={tweet.username}
    bg="gray.800"
    p={5}
    borderRadius="2xl"
    boxShadow="md"
    border="1px solid"
    borderColor="gray.700"
  >
    <VStack align="stretch" gap={3}>
      <HStack justify="space-between" align="start">
        <Box>
          <HStack>
            <Text fontWeight="bold" color="white">
              {tweet.name}
            </Text>
            <Badge colorPalette="blue">{tweet.tag}</Badge>
          </HStack>
          <Text color="gray.400" fontSize="sm">
            {tweet.username} · {tweet.time}
          </Text>
        </Box>
      </HStack>

      <Text color="white">{tweet.text}</Text>

      <HStack gap={6} color="gray.400" fontSize="sm">
        <Text>💬 {tweet.replies}</Text>
        <Text>❤️ {tweet.likes}</Text>
        <Text>🔁 Share</Text>
      </HStack>
    </VStack>
  </Box>
))} */