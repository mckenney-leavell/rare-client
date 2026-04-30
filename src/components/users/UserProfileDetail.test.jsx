import { render, screen, waitFor } from "@testing-library/react"
import { BrowserRouter } from "react-router-dom"
import { UserProfileDetail } from "./UserProfileDetail"
import { getProfile } from "../../managers/UserManager"

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom")
  return { ...actual, useParams: () => ({ userId: "2" }) }
})

vi.mock("../../managers/UserManager", () => ({
  getProfile: vi.fn(),
  uploadProfileImage: vi.fn(),
}))

vi.mock("../../managers/SubscriptionManager", () => ({
  subscribeToUser: vi.fn(),
  unsubscribeFromUser: vi.fn(),
}))

const buildProfile = (overrides = {}) => ({
  id: 2,
  full_name: "Jane Doe",
  username: "janedoe",
  email: "jane@example.com",
  created_on: "01/01/2023",
  user_type: "Author",
  profile_image_url: null,
  is_subscribed: false,
  subscriber_count: 3,
  post_count: 5,
  ...overrides,
})

const renderComponent = () =>
  render(
    <BrowserRouter>
      <UserProfileDetail />
    </BrowserRouter>
  )

describe("UserProfileDetail — post count", () => {
  beforeEach(() => {
    localStorage.clear()
    vi.clearAllMocks()
    localStorage.setItem("current_user_id", "1") // different from profile userId "2"
  })

  test("displays a Posts label in the profile table", async () => {
    getProfile.mockResolvedValue(buildProfile())
    renderComponent()
    await waitFor(() => expect(screen.getByText("Posts")).toBeInTheDocument())
  })

  test("displays the post count from the API response", async () => {
    getProfile.mockResolvedValue(buildProfile({ post_count: 7 }))
    renderComponent()
    await waitFor(() => expect(screen.getByText("7")).toBeInTheDocument())
  })

  test("displays zero when the user has no approved posts", async () => {
    getProfile.mockResolvedValue(buildProfile({ post_count: 0, subscriber_count: 99 }))
    renderComponent()
    await waitFor(() => expect(screen.getByText("Posts")).toBeInTheDocument())
    expect(screen.getByText("0")).toBeInTheDocument()
  })

  test("displays a high post count correctly", async () => {
    getProfile.mockResolvedValue(buildProfile({ post_count: 128 }))
    renderComponent()
    await waitFor(() => expect(screen.getByText("128")).toBeInTheDocument())
  })

  test("post count is visible when viewing another user's profile", async () => {
    getProfile.mockResolvedValue(buildProfile({ post_count: 11 }))
    renderComponent()
    await waitFor(() => expect(screen.getByText("Posts")).toBeInTheDocument())
    expect(screen.getByText("11")).toBeInTheDocument()
  })

  test("post count is visible when viewing own profile", async () => {
    getProfile.mockResolvedValue(buildProfile({ post_count: 9, subscriber_count: 100 }))
    localStorage.setItem("current_user_id", "2") // matches userId "2"
    renderComponent()
    await waitFor(() => expect(screen.getByText("Posts")).toBeInTheDocument())
    expect(screen.getByText("9")).toBeInTheDocument()
  })
})
